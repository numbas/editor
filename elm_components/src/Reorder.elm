module Reorder exposing
  ( Model
  , Collection
  , State
  , DropTarget(..)
  , MoveDirection(..)
  , Msg(..)
  , Destination(..)
  , init_state
  , index_collection
  , move_up
  , move_down
  , move_to_start
  , move_to_end
  , move_to_index
  , move_to_group
  , update
  , drag_classes
  , drop_attributes
  , draggable_attributes
  )

import Browser.Dom exposing (Element)
import Dict
import Html.Attributes as HA
import Html.Events as HE
import Json.Decode as JD
import List.Extra as LE
import Task exposing (Task)
import Tuple exposing (first, second, pair)
import Ui

type alias Collection group item = List (group, List item)

type MoveDirection
    = Previous
    | Next
    | First
    | Last

type Destination
  = Before
  | After

type DropTarget
  = DropItem (Int, Int)
  | DropGroup Int

type alias State =
  { dragging : Maybe Int
  , dragging_over : Maybe (DropTarget, Destination)
  }

type alias Config item =
  { group_id : Int -> String
  , item_id : (Int, Int) -> String
  , item_handle_id : item -> String
  }

type alias Model group item = (State, Config item, Collection group item)

type Msg
  = DragStart Int
  | DragEnd Int
  | DragLeave DropTarget
  | DragOver DropTarget Float
  | SetDragOver (Maybe (DropTarget, Destination))
  | KeyMove Int MoveDirection
  | Drop
  | NoOp

drag_classes : Model group item -> DropTarget -> List (String, Bool)
drag_classes (state, config, groups) target =
  [ ("dragover", Maybe.map first state.dragging_over == Just target)
  , ("dropping-before", state.dragging_over == Just (target, Before))
  , ("dropping-after", state.dragging_over == Just (target, After))
  , ("drop-target", True)
  ]

onWithY name msg =
  JD.field "clientY" JD.float
  |> JD.map (msg >> final_msg)
  |> HE.custom name

init_state : State
init_state =
  { dragging = Nothing
  , dragging_over = Nothing
  }

final_msg message = 
  { message = message
  , preventDefault = True
  , stopPropagation = True
  }
  
drop_attributes target =
  [ onWithY "dragenter" (DragOver target)
  , onWithY "dragover" (DragOver target)
  , HE.custom "dragleave" 
    <| JD.succeed 
    <| { message = DragLeave target
       , stopPropagation = True
       , preventDefault = True
       }
  , HE.custom "drop" (JD.succeed (final_msg Drop))
  ]

handle_keypress : JD.Decoder MoveDirection
handle_keypress =
    Ui.decode_keypress
    |> JD.andThen (\press -> if press.shift then JD.succeed press else JD.fail "no")
    |> JD.andThen (\press -> 
        let
            direction_map = Dict.fromList
                [ ("ArrowUp",  Previous)
                , ("ArrowLeft",  Previous)
                , ("ArrowRight",  Next)
                , ("ArrowDown",  Next)
                , ("Home",  First)
                , ("End",  Last)
                ]
        in
            Dict.get press.key direction_map 
            |> Maybe.map JD.succeed
            |> Maybe.withDefault (JD.fail "unhandled key")
       )

draggable_attributes target = case target of
  DropItem (gi, i) ->
    [ HE.on "dragstart" (JD.succeed <| DragStart i)
    , HE.on "dragend" (JD.succeed <| DragEnd i)
    , HE.preventDefaultOn "keydown" (handle_keypress |> JD.map (\m -> (KeyMove i m, True)))
    , HA.attribute "draggable" "true"
    ]

  DropGroup _ -> []

index_things : List (List a) -> List (List (Int, a))
index_things =
  List.foldl
    (\a (sn,ol) -> 
      (sn + List.length a, ol ++ [List.indexedMap (\i b -> (sn+i, b)) a])
    )
    (0, [])
  >> second

index_collection : Collection group item -> Collection (Int, group) (Int, item)
index_collection =
  List.foldl
    (\(g, a) (sn,ol) -> 
      (sn + List.length a, ol ++ [(g, List.indexedMap (\i b -> (sn+i, b)) a)])
    )
    (0, [])
  >> second
  >> List.indexedMap (\gi (g,l) -> ((gi,g), l))


type alias Mover a = Int -> List (List a) -> List (List a)

nested_reverse : List (List a) -> List (List a)
nested_reverse =
  List.map (List.reverse)
  >> List.reverse

move_up : Mover a
move_up i l = 
  List.foldr
    (\things (out,carry) ->
      let
        instep : (Int, a) -> (List a, Maybe a) -> (List a, Maybe a)
        instep (ti, thing) (ot, tcarry) = case tcarry of
            Just t -> (t::thing::ot, Nothing)
            Nothing -> if ti==i then (ot, Just thing) else (thing::ot, Nothing)
            
        (othings, ocarry) = List.foldr 
          instep
          ([], carry)
          things
      in
        case carry of
          Just a -> (((List.map second things) ++ [a])::out, Nothing)
          Nothing -> (othings::out, ocarry)
    )
    ([], Nothing)
    (index_things l)
  |> (\(ol, carry) -> case carry of
    Nothing -> ol
    Just a -> case ol of
      [] -> [[a]]
      g::rest -> (a::g)::rest
  )

revert_index : Int -> List (List a) -> Int
revert_index i c =
  let
    total = c |> List.map List.length |> List.sum 
  in
    total - i - 1

move_down : Mover a
move_down i l = 
    l |> nested_reverse |> move_up (revert_index i l) |> nested_reverse

move_to_start : Mover a
move_to_start i l =
  List.foldr
    (\things (out, carry) ->
      let
        (othings, ocarry) = List.foldr 
          (\(ti,thing) (ot, tcarry) -> case tcarry of
            Just a -> ((thing::ot), tcarry)
            Nothing -> if ti==i then (ot, Just thing) else (thing::ot, Nothing)
          )
          ([], carry)
          things
      in
        (othings::out, ocarry)
    )
    ([], Nothing)
    (index_things l)
  |> (\(ol, carry) -> case carry of
    Nothing -> ol
    Just a -> case ol of
      [] -> [[a]]
      g::rest -> (a::g)::rest
  )

move_to_end : Mover a
move_to_end i l = l |> nested_reverse |> move_to_start (revert_index i l) |> nested_reverse

insertAt : Int -> a -> List a -> List a
insertAt i x list =
  List.foldl 
    (\(j,y) (o,done) ->
      if j==i then (o++[x,y], True) else (o++[y], done)
    )
    ([], False)
    (List.indexedMap pair list)
  |> (\(o,done) -> if not done then o++[x] else o)

move_to_index : (Int, Int) -> Destination -> Mover a
move_to_index (gi, rj) destination i l =
  let
    il =
      index_things l

    mthing = il |> List.concatMap (List.filter (first >> (==) i)) |> List.head
  
    irl = il |> List.map (List.filter (first >> (/=) i))  -- remove the one that's being moved

    dj = case destination of
      Before -> rj
      After -> rj + 1
      
    j = if i<dj then dj-1 else dj -- change the destination, accounting for the fact the object has been removed

    gj = 
      irl
      |> LE.getAt gi
      |> Maybe.map (\group ->
          LE.findIndex (first >> (==) dj) group
          |> Maybe.withDefault (List.length group)
        )
      |> Maybe.withDefault 0

    nl = 
      mthing
      |> Maybe.map (\thing ->
        irl
        |> LE.updateAt gi (insertAt gj thing)
      )
      |> Maybe.withDefault il
  in
    nl |> List.map (List.map second)

move_to_group : Int -> Destination -> Mover a
move_to_group gi destination i l =
  let
    il =
      index_things l

    irl =
      il
      |> List.map (List.filter (first >> (/=) i)) -- remove the item that's being moved
      |> List.map (List.map second)

    mthing = il |> List.concatMap (List.filter (first >> (==) i)) |> List.head |> Maybe.map second
  in
    mthing
    |> Maybe.map (\thing ->
        irl
        |> LE.updateAt gi (\g -> case destination of
          Before -> thing :: g
          After -> g ++ [thing]
        )
      )
    |> Maybe.withDefault l

nocmd x = (x, Cmd.none)

update : Msg -> Model group item -> ((State, Collection group item), Cmd Msg)
update msg (state, config, collection) = case msg of
    NoOp -> (state, collection) |> nocmd
    
    DragStart i -> ({ state | dragging = Just i }, collection) |> nocmd
  
    DragEnd i -> ({ state | dragging = Nothing, dragging_over = Nothing }, collection) |> nocmd
  
    DragLeave t ->  ({ state | dragging_over = if Maybe.map first state.dragging_over == Just t then Nothing else state.dragging_over }, collection) |> nocmd
  
    DragOver target y -> 
      let
        task =
          let
            idb = case target of
              DropGroup gi -> config.group_id gi
              DropItem x -> config.item_id x
              
            mid : Element -> Float
            mid el = el.element.y + el.element.height / 2
            
          in
            Task.map
              (\eb -> if y < mid eb then Before else After)
              (Browser.Dom.getElement idb)
              
        tmsg = Task.map (\d -> SetDragOver (Just (target, d))) task
        cmd = Task.attempt (Result.withDefault NoOp) tmsg
      in
        ((state, collection), cmd)
  
    SetDragOver d -> ({ state | dragging_over = d }, collection) |> nocmd
  
    Drop -> case Maybe.map2 pair state.dragging state.dragging_over of
      Nothing -> (state, collection) |> nocmd
      Just (i, (target, destination)) ->
        let
          things = List.map second collection
          groups = List.map first collection
        
          fn = case target of
            DropGroup gi -> move_to_group gi
            DropItem (gi,j) -> move_to_index (gi,j)
  
          nthings = fn destination i things
  
          ncollection = 
            List.map2 (pair)
              groups
              nthings
        in
          (state, ncollection) |> nocmd
  
    KeyMove i direction ->
        let
            fn = case direction of
                Previous -> move_up
                Next -> move_down
                First -> move_to_start
                Last -> move_to_end

            things = List.map second collection

            mthing: Maybe item
            mthing =
                things
                |> index_things
                |> List.concat
                |> LE.getAt i
                |> Maybe.map second

            groups = List.map first collection
  
            nthings = fn i things
  
            ncollection = 
                List.map2 (pair)
                groups
                nthings

            focus_task = case mthing of
                Just thing -> Task.attempt (\_ -> NoOp) <| Browser.Dom.focus <| config.item_handle_id thing
                Nothing -> Cmd.none
        in
            ((state, ncollection), focus_task)
