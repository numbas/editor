(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}

console.warn('Compiled in DEV mode. Follow the advice at https://elm-lang.org/0.19.2/optimize for better performance and smaller assets.');


// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $elm$core$Set$toList(x);
		y = $elm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	/**_UNUSED/
	if (x.$ < 0)
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**_UNUSED/
	if (typeof x.$ === 'undefined')
	//*/
	/**/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $elm$core$Basics$LT : n ? $elm$core$Basics$GT : $elm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0_UNUSED = 0;
var _Utils_Tuple0 = { $: '#0' };

function _Utils_Tuple2_UNUSED(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3_UNUSED(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr_UNUSED(c) { return c; }
function _Utils_chr(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil_UNUSED = { $: 0 };
var _List_Nil = { $: '[]' };

function _List_Cons_UNUSED(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $elm$core$Basics$EQ ? 0 : ord === $elm$core$Basics$LT ? -1 : 1;
	}));
});



var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// LOG

var _Debug_log_UNUSED = F2(function(tag, value)
{
	return value;
});

var _Debug_log = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString_UNUSED(value)
{
	return '<internals>';
}

function _Debug_toString(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash_UNUSED(identifier)
{
	throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
}


function _Debug_crash(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.start.line === region.end.line)
	{
		return 'on line ' + region.start.line;
	}
	return 'on lines ' + region.start.line + ' through ' + region.end.line;
}



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a) { return a % b; });

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $elm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $elm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $elm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $elm$core$Maybe$Nothing
		: $elm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $elm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**/
function _Json_errorToString(error)
{
	return $elm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $elm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $elm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $elm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $elm$core$Result$Ok(value)
		: (value instanceof String)
			? $elm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $elm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (Object.prototype.hasOwnProperty.call(value, key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$elm$core$Result$isOk(result))
					{
						return $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $elm$core$Result$Ok($elm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$elm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $elm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$elm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($elm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $elm$core$Result$Err($elm$json$Json$Decode$OneOf($elm$core$List$reverse(errors)));

		case 1:
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $elm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$elm$core$Result$isOk(result))
		{
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $elm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($elm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap(value) { return { $: 0, a: value }; }
function _Json_unwrap(value) { return value.a; }

function _Json_wrap_UNUSED(value) { return value; }
function _Json_unwrap_UNUSED(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	var unwrapped = _Json_unwrap(value);
	if (!(key === 'toJSON' && typeof unwrapped === 'function'))
	{
		object[key] = unwrapped;
	}
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.init,
		impl.update,
		impl.subscriptions,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$elm$core$Result$isOk(result) || _Debug_crash(2 /**/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$elm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export_UNUSED(exports)
{
	scope['Elm']
		? _Platform_mergeExportsProd(scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export(exports)
{
	scope['Elm']
		? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**_UNUSED/
	var node = args['node'];
	//*/
	/**/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'outerHTML' || key == 'formAction' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**_UNUSED/''//*//**/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**_UNUSED/''//*//**/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (
		(typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		||
		(Array.isArray(_Json_unwrap(value)) && _VirtualDom_RE_js_html.test(String(_Json_unwrap(value))))
	)
		? _Json_wrap(
			/**_UNUSED/''//*//**/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($elm$json$Json$Decode$map, func, handler.a)
				:
			A3($elm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$elm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		message: func(record.message),
		stopPropagation: record.stopPropagation,
		preventDefault: record.preventDefault
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $elm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$elm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.message;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.stopPropagation;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.preventDefault) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}




// ELEMENT


var _Debugger_element;

var _Browser_element = _Debugger_element || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.init,
		impl.update,
		impl.subscriptions,
		function(sendToApp, initialModel) {
			var view = impl.view;
			/**_UNUSED/
			var domNode = args['node'];
			//*/
			/**/
			var domNode = args && args['node'] ? args['node'] : _Debug_crash(0);
			//*/
			var currNode = _VirtualDom_virtualize(domNode);

			return _Browser_makeAnimator(initialModel, function(model)
			{
				var nextNode = view(model);
				var patches = _VirtualDom_diff(currNode, nextNode);
				domNode = _VirtualDom_applyPatches(domNode, currNode, patches, sendToApp);
				currNode = nextNode;
			});
		}
	);
});



// DOCUMENT


var _Debugger_document;

var _Browser_document = _Debugger_document || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.init,
		impl.update,
		impl.subscriptions,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.setup && impl.setup(sendToApp)
			var view = impl.view;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				_VirtualDom_divertHrefToApp = divertHrefToApp;
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
				var patches = _VirtualDom_diff(currNode, nextNode);
				bodyNode = _VirtualDom_applyPatches(bodyNode, currNode, patches, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp = 0;
				(title !== doc.title) && (_VirtualDom_doc.title = title = doc.title);
			});
		}
	);
});



// ANIMATION


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


function _Browser_makeAnimator(model, draw)
{
	draw(model);

	var state = 0;

	function updateIfNeeded()
	{
		state = state === 1
			? 0
			: ( _Browser_requestAnimationFrame(updateIfNeeded), draw(model), 1 );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( draw(model),
				state === 2 && (state = 1)
				)
			: ( state === 0 && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 2
				);
	};
}



// APPLICATION


function _Browser_application(impl)
{
	var onUrlChange = impl.onUrlChange;
	var onUrlRequest = impl.onUrlRequest;
	var key = function() { key.a(onUrlChange(_Browser_getUrl())); };

	return _Browser_document({
		setup: function(sendToApp)
		{
			key.a = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
					var curr = _Browser_getUrl();
					var next = $elm$url$Url$fromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.protocol === next.protocol
							&& curr.host === next.host
							&& curr.port_.a === next.port_.a
						)
							? $elm$browser$Browser$Internal(next)
							: $elm$browser$Browser$External(href)
					));
				}
			});
		},
		init: function(flags)
		{
			return A3(impl.init, flags, _Browser_getUrl(), key);
		},
		view: impl.view,
		update: impl.update,
		subscriptions: impl.subscriptions
	});
}

function _Browser_getUrl()
{
	return $elm$url$Url$fromString(_VirtualDom_doc.location.href).a || _Debug_crash(1);
}

var _Browser_go = F2(function(key, n)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});

var _Browser_pushUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});

var _Browser_replaceUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});



// GLOBAL EVENTS


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;

var _Browser_on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});

var _Browser_decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return $elm$core$Result$isOk(result) ? $elm$core$Maybe$Just(result.a) : $elm$core$Maybe$Nothing;
});



// PAGE VISIBILITY


function _Browser_visibilityInfo()
{
	return (typeof _VirtualDom_doc.hidden !== 'undefined')
		? { hidden: 'hidden', change: 'visibilitychange' }
		:
	(typeof _VirtualDom_doc.mozHidden !== 'undefined')
		? { hidden: 'mozHidden', change: 'mozvisibilitychange' }
		:
	(typeof _VirtualDom_doc.msHidden !== 'undefined')
		? { hidden: 'msHidden', change: 'msvisibilitychange' }
		:
	(typeof _VirtualDom_doc.webkitHidden !== 'undefined')
		? { hidden: 'webkitHidden', change: 'webkitvisibilitychange' }
		: { hidden: 'hidden', change: 'visibilitychange' };
}



// ANIMATION FRAMES


function _Browser_rAF()
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


function _Browser_now()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}



// DOM STUFF


function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = document.getElementById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail($elm$browser$Browser$Dom$NotFound(id))
			);
		});
	});
}


function _Browser_withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// FOCUS and BLUR


var _Browser_call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});



// WINDOW VIEWPORT


function _Browser_getViewport()
{
	return {
		scene: _Browser_getScene(),
		viewport: {
			x: _Browser_window.pageXOffset,
			y: _Browser_window.pageYOffset,
			width: _Browser_doc.documentElement.clientWidth,
			height: _Browser_doc.documentElement.clientHeight
		}
	};
}

function _Browser_getScene()
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	return {
		width: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		height: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
}

var _Browser_setViewport = F2(function(x, y)
{
	return _Browser_withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});



// ELEMENT VIEWPORT


function _Browser_getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			scene: {
				width: node.scrollWidth,
				height: node.scrollHeight
			},
			viewport: {
				x: node.scrollLeft,
				y: node.scrollTop,
				width: node.clientWidth,
				height: node.clientHeight
			}
		};
	});
}


var _Browser_setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});



// ELEMENT


function _Browser_getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			scene: _Browser_getScene(),
			viewport: {
				x: x,
				y: y,
				width: _Browser_doc.documentElement.clientWidth,
				height: _Browser_doc.documentElement.clientHeight
			},
			element: {
				x: x + rect.left,
				y: y + rect.top,
				width: rect.width,
				height: rect.height
			}
		};
	});
}



// LOAD and RELOAD


function _Browser_reload(skipCache)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
}

function _Browser_load(url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
}




// STRINGS


var _Parser_isSubString = F5(function(smallString, offset, row, col, bigString)
{
	var smallLength = smallString.length;
	var isGood = offset + smallLength <= bigString.length;

	for (var i = 0; isGood && i < smallLength; )
	{
		var code = bigString.charCodeAt(offset);
		isGood =
			smallString[i++] === bigString[offset++]
			&& (
				code === 0x000A /* \n */
					? ( row++, col=1 )
					: ( col++, (code & 0xF800) === 0xD800 ? smallString[i++] === bigString[offset++] : 1 )
			)
	}

	return _Utils_Tuple3(isGood ? offset : -1, row, col);
});



// CHARS


var _Parser_isSubChar = F3(function(predicate, offset, string)
{
	return (
		string.length <= offset
			? -1
			:
		(string.charCodeAt(offset) & 0xF800) === 0xD800
			? (predicate(_Utils_chr(string.substr(offset, 2))) ? offset + 2 : -1)
			:
		(predicate(_Utils_chr(string[offset]))
			? ((string[offset] === '\n') ? -2 : (offset + 1))
			: -1
		)
	);
});


var _Parser_isAsciiCode = F3(function(code, offset, string)
{
	return string.charCodeAt(offset) === code;
});



// NUMBERS


var _Parser_chompBase10 = F2(function(offset, string)
{
	for (; offset < string.length; offset++)
	{
		var code = string.charCodeAt(offset);
		if (code < 0x30 || 0x39 < code)
		{
			return offset;
		}
	}
	return offset;
});


var _Parser_consumeBase = F3(function(base, offset, string)
{
	for (var total = 0; offset < string.length; offset++)
	{
		var digit = string.charCodeAt(offset) - 0x30;
		if (digit < 0 || base <= digit) break;
		total = base * total + digit;
	}
	return _Utils_Tuple2(offset, total);
});


var _Parser_consumeBase16 = F2(function(offset, string)
{
	for (var total = 0; offset < string.length; offset++)
	{
		var code = string.charCodeAt(offset);
		if (0x30 <= code && code <= 0x39)
		{
			total = 16 * total + code - 0x30;
		}
		else if (0x41 <= code && code <= 0x46)
		{
			total = 16 * total + code - 55;
		}
		else if (0x61 <= code && code <= 0x66)
		{
			total = 16 * total + code - 87;
		}
		else
		{
			break;
		}
	}
	return _Utils_Tuple2(offset, total);
});



// FIND STRING


var _Parser_findSubString = F5(function(smallString, offset, row, col, bigString)
{
	var newOffset = bigString.indexOf(smallString, offset);
	var target = newOffset < 0 ? bigString.length : newOffset + smallString.length;

	while (offset < target)
	{
		var code = bigString.charCodeAt(offset++);
		code === 0x000A /* \n */
			? ( col=1, row++ )
			: ( col++, (code & 0xF800) === 0xD800 && offset++ )
	}

	return _Utils_Tuple3(newOffset, row, col);
});



// SEND REQUEST

var _Http_toTask = F3(function(router, toTask, request)
{
	return _Scheduler_binding(function(callback)
	{
		function done(response) {
			callback(toTask(request.expect.a(response)));
		}

		var xhr = new XMLHttpRequest();
		xhr.addEventListener('error', function() { done($elm$http$Http$NetworkError_); });
		xhr.addEventListener('timeout', function() { done($elm$http$Http$Timeout_); });
		xhr.addEventListener('load', function() { done(_Http_toResponse(request.expect.b, xhr)); });
		$elm$core$Maybe$isJust(request.tracker) && _Http_track(router, xhr, request.tracker.a);

		try {
			xhr.open(request.method, request.url, true);
		} catch (e) {
			return done($elm$http$Http$BadUrl_(request.url));
		}

		_Http_configureRequest(xhr, request);

		request.body.a && xhr.setRequestHeader('Content-Type', request.body.a);
		xhr.send(request.body.b);

		return function() { xhr.c = true; xhr.abort(); };
	});
});


// CONFIGURE

function _Http_configureRequest(xhr, request)
{
	for (var headers = request.headers; headers.b; headers = headers.b) // WHILE_CONS
	{
		xhr.setRequestHeader(headers.a.a, headers.a.b);
	}
	xhr.timeout = request.timeout.a || 0;
	xhr.responseType = request.expect.d;
	xhr.withCredentials = request.allowCookiesFromOtherDomains;
}


// RESPONSES

function _Http_toResponse(toBody, xhr)
{
	return A2(
		200 <= xhr.status && xhr.status < 300 ? $elm$http$Http$GoodStatus_ : $elm$http$Http$BadStatus_,
		_Http_toMetadata(xhr),
		toBody(xhr.response)
	);
}


// METADATA

function _Http_toMetadata(xhr)
{
	return {
		url: xhr.responseURL,
		statusCode: xhr.status,
		statusText: xhr.statusText,
		headers: _Http_parseHeaders(xhr.getAllResponseHeaders())
	};
}


// HEADERS

function _Http_parseHeaders(rawHeaders)
{
	if (!rawHeaders)
	{
		return $elm$core$Dict$empty;
	}

	var headers = $elm$core$Dict$empty;
	var headerPairs = rawHeaders.split('\r\n');
	for (var i = headerPairs.length; i--; )
	{
		var headerPair = headerPairs[i];
		var index = headerPair.indexOf(': ');
		if (index > 0)
		{
			var key = headerPair.substring(0, index);
			var value = headerPair.substring(index + 2);

			headers = A3($elm$core$Dict$update, key, function(oldValue) {
				return $elm$core$Maybe$Just($elm$core$Maybe$isJust(oldValue)
					? value + ', ' + oldValue.a
					: value
				);
			}, headers);
		}
	}
	return headers;
}


// EXPECT

var _Http_expect = F3(function(type, toBody, toValue)
{
	return {
		$: 0,
		d: type,
		b: toBody,
		a: toValue
	};
});

var _Http_mapExpect = F2(function(func, expect)
{
	return {
		$: 0,
		d: expect.d,
		b: expect.b,
		a: function(x) { return func(expect.a(x)); }
	};
});

function _Http_toDataView(arrayBuffer)
{
	return new DataView(arrayBuffer);
}


// BODY and PARTS

var _Http_emptyBody = { $: 0 };
var _Http_pair = F2(function(a, b) { return { $: 0, a: a, b: b }; });

function _Http_toFormData(parts)
{
	for (var formData = new FormData(); parts.b; parts = parts.b) // WHILE_CONS
	{
		var part = parts.a;
		formData.append(part.a, part.b);
	}
	return formData;
}

var _Http_bytesToBlob = F2(function(mime, bytes)
{
	return new Blob([bytes], { type: mime });
});


// PROGRESS

function _Http_track(router, xhr, tracker)
{
	// TODO check out lengthComputable on loadstart event

	xhr.upload.addEventListener('progress', function(event) {
		if (xhr.c) { return; }
		_Scheduler_rawSpawn(A2($elm$core$Platform$sendToSelf, router, _Utils_Tuple2(tracker, $elm$http$Http$Sending({
			sent: event.loaded,
			size: event.total
		}))));
	});
	xhr.addEventListener('progress', function(event) {
		if (xhr.c) { return; }
		_Scheduler_rawSpawn(A2($elm$core$Platform$sendToSelf, router, _Utils_Tuple2(tracker, $elm$http$Http$Receiving({
			received: event.loaded,
			size: event.lengthComputable ? $elm$core$Maybe$Just(event.total) : $elm$core$Maybe$Nothing
		}))));
	});
}


function _Time_now(millisToPosix)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(millisToPosix(Date.now())));
	});
}

var _Time_setInterval = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

function _Time_here()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(
			A2($elm$time$Time$customZone, -(new Date().getTimezoneOffset()), _List_Nil)
		));
	});
}


function _Time_getZoneName()
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = $elm$time$Time$Name(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = $elm$time$Time$Offset(new Date().getTimezoneOffset());
		}
		callback(_Scheduler_succeed(name));
	});
}



var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});
var $elm$core$Basics$EQ = {$: 'EQ'};
var $elm$core$Basics$GT = {$: 'GT'};
var $elm$core$Basics$LT = {$: 'LT'};
var $elm$core$List$cons = _List_cons;
var $elm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === 'RBEmpty_elm_builtin') {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $elm$core$Dict$toList = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$elm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Dict$keys = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($elm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Set$toList = function (_v0) {
	var dict = _v0.a;
	return $elm$core$Dict$keys(dict);
};
var $elm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $elm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (node.$ === 'SubTree') {
					var subTree = node.a;
					return A3($elm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($elm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$elm$core$Elm$JsArray$foldr,
			helper,
			A3($elm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $elm$core$Array$toList = function (array) {
	return A3($elm$core$Array$foldr, $elm$core$List$cons, _List_Nil, array);
};
var $elm$core$Result$Err = function (a) {
	return {$: 'Err', a: a};
};
var $elm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 'Failure', a: a, b: b};
	});
var $elm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 'Field', a: a, b: b};
	});
var $elm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 'Index', a: a, b: b};
	});
var $elm$core$Result$Ok = function (a) {
	return {$: 'Ok', a: a};
};
var $elm$json$Json$Decode$OneOf = function (a) {
	return {$: 'OneOf', a: a};
};
var $elm$core$Basics$False = {$: 'False'};
var $elm$core$Basics$add = _Basics_add;
var $elm$core$Maybe$Just = function (a) {
	return {$: 'Just', a: a};
};
var $elm$core$Maybe$Nothing = {$: 'Nothing'};
var $elm$core$String$all = _String_all;
var $elm$core$Basics$and = _Basics_and;
var $elm$core$Basics$append = _Utils_append;
var $elm$json$Json$Encode$encode = _Json_encode;
var $elm$core$String$fromInt = _String_fromNumber;
var $elm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $elm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $elm$json$Json$Decode$indent = function (str) {
	return A2(
		$elm$core$String$join,
		'\u000A    ',
		A2($elm$core$String$split, '\u000A', str));
};
var $elm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $elm$core$List$length = function (xs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $elm$core$List$map2 = _List_map2;
var $elm$core$Basics$le = _Utils_le;
var $elm$core$Basics$sub = _Basics_sub;
var $elm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($elm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $elm$core$List$range = F2(
	function (lo, hi) {
		return A3($elm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $elm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$map2,
			f,
			A2(
				$elm$core$List$range,
				0,
				$elm$core$List$length(xs) - 1),
			xs);
	});
var $elm$core$Char$toCode = _Char_toCode;
var $elm$core$Char$isLower = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $elm$core$Char$isUpper = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $elm$core$Basics$or = _Basics_or;
var $elm$core$Char$isAlpha = function (_char) {
	return $elm$core$Char$isLower(_char) || $elm$core$Char$isUpper(_char);
};
var $elm$core$Char$isDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $elm$core$Char$isAlphaNum = function (_char) {
	return $elm$core$Char$isLower(_char) || ($elm$core$Char$isUpper(_char) || $elm$core$Char$isDigit(_char));
};
var $elm$core$List$reverse = function (list) {
	return A3($elm$core$List$foldl, $elm$core$List$cons, _List_Nil, list);
};
var $elm$core$String$uncons = _String_uncons;
var $elm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\u000A\u000A(' + ($elm$core$String$fromInt(i + 1) + (') ' + $elm$json$Json$Decode$indent(
			$elm$json$Json$Decode$errorToString(error))));
	});
var $elm$json$Json$Decode$errorToString = function (error) {
	return A2($elm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $elm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 'Field':
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $elm$core$String$uncons(f);
						if (_v1.$ === 'Nothing') {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $elm$core$Char$isAlpha(_char) && A2($elm$core$String$all, $elm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\u0027' + (f + '\u0027]'));
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 'Index':
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($elm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 'OneOf':
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$elm$core$String$join,
									'',
									$elm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$elm$core$String$join,
										'',
										$elm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($elm$core$String$fromInt(
								$elm$core$List$length(errors)) + ' ways:'));
							return A2(
								$elm$core$String$join,
								'\u000A\u000A',
								A2(
									$elm$core$List$cons,
									introduction,
									A2($elm$core$List$indexedMap, $elm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\u000A\u000A';
						} else {
							return 'Problem with the value at json' + (A2(
								$elm$core$String$join,
								'',
								$elm$core$List$reverse(context)) + ':\u000A\u000A    ');
						}
					}();
					return introduction + ($elm$json$Json$Decode$indent(
						A2($elm$json$Json$Encode$encode, 4, json)) + ('\u000A\u000A' + msg));
			}
		}
	});
var $elm$core$Array$branchFactor = 32;
var $elm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 'Array_elm_builtin', a: a, b: b, c: c, d: d};
	});
var $elm$core$Elm$JsArray$empty = _JsArray_empty;
var $elm$core$Basics$ceiling = _Basics_ceiling;
var $elm$core$Basics$fdiv = _Basics_fdiv;
var $elm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $elm$core$Basics$toFloat = _Basics_toFloat;
var $elm$core$Array$shiftStep = $elm$core$Basics$ceiling(
	A2($elm$core$Basics$logBase, 2, $elm$core$Array$branchFactor));
var $elm$core$Array$empty = A4($elm$core$Array$Array_elm_builtin, 0, $elm$core$Array$shiftStep, $elm$core$Elm$JsArray$empty, $elm$core$Elm$JsArray$empty);
var $elm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $elm$core$Array$Leaf = function (a) {
	return {$: 'Leaf', a: a};
};
var $elm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $elm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $elm$core$Basics$eq = _Utils_equal;
var $elm$core$Basics$floor = _Basics_floor;
var $elm$core$Elm$JsArray$length = _JsArray_length;
var $elm$core$Basics$gt = _Utils_gt;
var $elm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $elm$core$Basics$mul = _Basics_mul;
var $elm$core$Array$SubTree = function (a) {
	return {$: 'SubTree', a: a};
};
var $elm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $elm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$elm$core$List$cons,
				$elm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $elm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $elm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $elm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $elm$core$Basics$ceiling(nodeListSize / $elm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($elm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $elm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.nodeListSize) {
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.tail),
				$elm$core$Array$shiftStep,
				$elm$core$Elm$JsArray$empty,
				builder.tail);
		} else {
			var treeLen = builder.nodeListSize * $elm$core$Array$branchFactor;
			var depth = $elm$core$Basics$floor(
				A2($elm$core$Basics$logBase, $elm$core$Array$branchFactor, treeLen - 1));
			var correctNodeList = reverseNodeList ? $elm$core$List$reverse(builder.nodeList) : builder.nodeList;
			var tree = A2($elm$core$Array$treeFromBuilder, correctNodeList, builder.nodeListSize);
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.tail) + treeLen,
				A2($elm$core$Basics$max, 5, depth * $elm$core$Array$shiftStep),
				tree,
				builder.tail);
		}
	});
var $elm$core$Basics$idiv = _Basics_idiv;
var $elm$core$Basics$lt = _Utils_lt;
var $elm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					false,
					{nodeList: nodeList, nodeListSize: (len / $elm$core$Array$branchFactor) | 0, tail: tail});
			} else {
				var leaf = $elm$core$Array$Leaf(
					A3($elm$core$Elm$JsArray$initialize, $elm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $elm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($elm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $elm$core$Basics$remainderBy = _Basics_remainderBy;
var $elm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $elm$core$Array$empty;
		} else {
			var tailLen = len % $elm$core$Array$branchFactor;
			var tail = A3($elm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			var initialFromIndex = (len - tailLen) - $elm$core$Array$branchFactor;
			return A5($elm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $elm$core$Basics$True = {$: 'True'};
var $elm$core$Result$isOk = function (result) {
	if (result.$ === 'Ok') {
		return true;
	} else {
		return false;
	}
};
var $elm$json$Json$Decode$map = _Json_map1;
var $elm$json$Json$Decode$map2 = _Json_map2;
var $elm$json$Json$Decode$succeed = _Json_succeed;
var $elm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 'Normal':
			return 0;
		case 'MayStopPropagation':
			return 1;
		case 'MayPreventDefault':
			return 2;
		default:
			return 3;
	}
};
var $elm$browser$Browser$External = function (a) {
	return {$: 'External', a: a};
};
var $elm$browser$Browser$Internal = function (a) {
	return {$: 'Internal', a: a};
};
var $elm$core$Basics$identity = function (x) {
	return x;
};
var $elm$browser$Browser$Dom$NotFound = function (a) {
	return {$: 'NotFound', a: a};
};
var $elm$url$Url$Http = {$: 'Http'};
var $elm$url$Url$Https = {$: 'Https'};
var $elm$url$Url$Url = F6(
	function (protocol, host, port_, path, query, fragment) {
		return {fragment: fragment, host: host, path: path, port_: port_, protocol: protocol, query: query};
	});
var $elm$core$String$contains = _String_contains;
var $elm$core$String$length = _String_length;
var $elm$core$String$slice = _String_slice;
var $elm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$elm$core$String$slice,
			n,
			$elm$core$String$length(string),
			string);
	});
var $elm$core$String$indexes = _String_indexes;
var $elm$core$String$isEmpty = function (string) {
	return string === '';
};
var $elm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($elm$core$String$slice, 0, n, string);
	});
var $elm$core$String$toInt = _String_toInt;
var $elm$url$Url$chompBeforePath = F5(
	function (protocol, path, params, frag, str) {
		if ($elm$core$String$isEmpty(str) || A2($elm$core$String$contains, '@', str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, ':', str);
			if (!_v0.b) {
				return $elm$core$Maybe$Just(
					A6($elm$url$Url$Url, protocol, str, $elm$core$Maybe$Nothing, path, params, frag));
			} else {
				if (!_v0.b.b) {
					var i = _v0.a;
					var _v1 = $elm$core$String$toInt(
						A2($elm$core$String$dropLeft, i + 1, str));
					if (_v1.$ === 'Nothing') {
						return $elm$core$Maybe$Nothing;
					} else {
						var port_ = _v1;
						return $elm$core$Maybe$Just(
							A6(
								$elm$url$Url$Url,
								protocol,
								A2($elm$core$String$left, i, str),
								port_,
								path,
								params,
								frag));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		}
	});
var $elm$url$Url$chompBeforeQuery = F4(
	function (protocol, params, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '/', str);
			if (!_v0.b) {
				return A5($elm$url$Url$chompBeforePath, protocol, '/', params, frag, str);
			} else {
				var i = _v0.a;
				return A5(
					$elm$url$Url$chompBeforePath,
					protocol,
					A2($elm$core$String$dropLeft, i, str),
					params,
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompBeforeFragment = F3(
	function (protocol, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '?', str);
			if (!_v0.b) {
				return A4($elm$url$Url$chompBeforeQuery, protocol, $elm$core$Maybe$Nothing, frag, str);
			} else {
				var i = _v0.a;
				return A4(
					$elm$url$Url$chompBeforeQuery,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompAfterProtocol = F2(
	function (protocol, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '#', str);
			if (!_v0.b) {
				return A3($elm$url$Url$chompBeforeFragment, protocol, $elm$core$Maybe$Nothing, str);
			} else {
				var i = _v0.a;
				return A3(
					$elm$url$Url$chompBeforeFragment,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$core$String$startsWith = _String_startsWith;
var $elm$url$Url$fromString = function (str) {
	return A2($elm$core$String$startsWith, 'http://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		$elm$url$Url$Http,
		A2($elm$core$String$dropLeft, 7, str)) : (A2($elm$core$String$startsWith, 'https://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		$elm$url$Url$Https,
		A2($elm$core$String$dropLeft, 8, str)) : $elm$core$Maybe$Nothing);
};
var $elm$core$Basics$never = function (_v0) {
	never:
	while (true) {
		var nvr = _v0.a;
		var $temp$_v0 = nvr;
		_v0 = $temp$_v0;
		continue never;
	}
};
var $elm$core$Task$Perform = function (a) {
	return {$: 'Perform', a: a};
};
var $elm$core$Task$succeed = _Scheduler_succeed;
var $elm$core$Task$init = $elm$core$Task$succeed(_Utils_Tuple0);
var $elm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$elm$core$List$foldl,
							fn,
							acc,
							$elm$core$List$reverse(r4)) : A4($elm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $elm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($elm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $elm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$elm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $elm$core$Task$andThen = _Scheduler_andThen;
var $elm$core$Task$map = F2(
	function (func, taskA) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return $elm$core$Task$succeed(
					func(a));
			},
			taskA);
	});
var $elm$core$Task$map2 = F3(
	function (func, taskA, taskB) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return $elm$core$Task$succeed(
							A2(func, a, b));
					},
					taskB);
			},
			taskA);
	});
var $elm$core$Task$sequence = function (tasks) {
	return A3(
		$elm$core$List$foldr,
		$elm$core$Task$map2($elm$core$List$cons),
		$elm$core$Task$succeed(_List_Nil),
		tasks);
};
var $elm$core$Platform$sendToApp = _Platform_sendToApp;
var $elm$core$Task$spawnCmd = F2(
	function (router, _v0) {
		var task = _v0.a;
		return _Scheduler_spawn(
			A2(
				$elm$core$Task$andThen,
				$elm$core$Platform$sendToApp(router),
				task));
	});
var $elm$core$Task$onEffects = F3(
	function (router, commands, state) {
		return A2(
			$elm$core$Task$map,
			function (_v0) {
				return _Utils_Tuple0;
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Task$spawnCmd(router),
					commands)));
	});
var $elm$core$Task$onSelfMsg = F3(
	function (_v0, _v1, _v2) {
		return $elm$core$Task$succeed(_Utils_Tuple0);
	});
var $elm$core$Task$cmdMap = F2(
	function (tagger, _v0) {
		var task = _v0.a;
		return $elm$core$Task$Perform(
			A2($elm$core$Task$map, tagger, task));
	});
_Platform_effectManagers['Task'] = _Platform_createManager($elm$core$Task$init, $elm$core$Task$onEffects, $elm$core$Task$onSelfMsg, $elm$core$Task$cmdMap);
var $elm$core$Task$command = _Platform_leaf('Task');
var $elm$core$Task$perform = F2(
	function (toMessage, task) {
		return $elm$core$Task$command(
			$elm$core$Task$Perform(
				A2($elm$core$Task$map, toMessage, task)));
	});
var $elm$browser$Browser$element = _Browser_element;
var $author$project$QuestionEditor$ActiveModel = function (a) {
	return {$: 'ActiveModel', a: a};
};
var $author$project$QuestionEditor$ErrorModel = function (a) {
	return {$: 'ErrorModel', a: a};
};
var $elm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (maybeValue.$ === 'Just') {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$QuestionEditor$ask_numbas = _Platform_outgoingPort('ask_numbas', $elm$core$Basics$identity);
var $elm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(_Utils_Tuple0),
			pairs));
};
var $elm$json$Json$Encode$string = _Json_wrap;
var $author$project$QuestionEditor$do_ask_numbas = function (q) {
	return $author$project$QuestionEditor$ask_numbas(
		$elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'command',
					$elm$json$Json$Encode$string(q.command)),
					_Utils_Tuple2('key', q.key),
					_Utils_Tuple2('param', q.param)
				])));
};
var $elm$json$Json$Encode$int = _Json_wrap;
var $elm$json$Json$Encode$list = F2(
	function (func, entries) {
		return _Json_wrap(
			A3(
				$elm$core$List$foldl,
				_Json_addEntry(func),
				_Json_emptyArray(_Utils_Tuple0),
				entries));
	});
var $author$project$QuestionEditor$ask_numbas_about_variable = F3(
	function (_v0, command, param) {
		var gi = _v0.a;
		var vi = _v0.b;
		return $author$project$QuestionEditor$do_ask_numbas(
			{
				command: command,
				key: $elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'variable',
							A2(
								$elm$json$Json$Encode$list,
								$elm$json$Json$Encode$int,
								_List_fromArray(
									[gi, vi])))
						])),
				param: param
			});
	});
var $author$project$Settings$at = F2(
	function (at_, s) {
		return _Utils_update(
			s,
			{
				at: _Utils_ap(s.at, at_)
			});
	});
var $author$project$Settings$Field = function (a) {
	return {$: 'Field', a: a};
};
var $author$project$Settings$atField = function (k) {
	return $author$project$Settings$at(
		_List_fromArray(
			[
				$author$project$Settings$Field(k)
			]));
};
var $elm$core$Platform$Cmd$batch = _Platform_batch;
var $elm$core$List$append = F2(
	function (xs, ys) {
		if (!ys.b) {
			return xs;
		} else {
			return A3($elm$core$List$foldr, $elm$core$List$cons, ys, xs);
		}
	});
var $elm$core$List$concat = function (lists) {
	return A3($elm$core$List$foldr, $elm$core$List$append, _List_Nil, lists);
};
var $elm$core$List$concatMap = F2(
	function (f, list) {
		return $elm$core$List$concat(
			A2($elm$core$List$map, f, list));
	});
var $elm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (_v0.$ === 'Just') {
			var x = _v0.a;
			return A2($elm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $elm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			$elm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $elm$json$Json$Decode$bool = _Json_decodeBool;
var $elm$json$Json$Decode$float = _Json_decodeFloat;
var $elm$core$String$fromFloat = _String_fromNumber;
var $elm$json$Json$Decode$andThen = _Json_andThen;
var $elm$json$Json$Decode$decodeValue = _Json_run;
var $elm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $elm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($elm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $elm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(x);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$json$Json$Decode$list = _Json_decodeList;
var $elm$core$Tuple$pair = F2(
	function (a, b) {
		return _Utils_Tuple2(a, b);
	});
var $elm$core$Tuple$second = function (_v0) {
	var y = _v0.b;
	return y;
};
var $elm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (maybe.$ === 'Just') {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $author$project$Settings$decode_index_where = function (prop) {
	return A2(
		$elm$json$Json$Decode$map,
		A2(
			$elm$core$Basics$composeR,
			$elm$core$List$indexedMap($elm$core$Tuple$pair),
			function (ps) {
				return A2(
					$elm$core$Maybe$withDefault,
					$elm$core$List$length(ps),
					$elm$core$List$head(
						A2(
							$elm$core$List$map,
							$elm$core$Tuple$first,
							A2($elm$core$List$filter, $elm$core$Tuple$second, ps))));
			}),
		$elm$json$Json$Decode$list(prop));
};
var $elm$json$Json$Decode$fail = _Json_fail;
var $elm$json$Json$Decode$field = _Json_decodeField;
var $elm$json$Json$Decode$index = _Json_decodeIndex;
var $elm$json$Json$Decode$oneOf = _Json_oneOf;
var $elm$core$Result$toMaybe = function (result) {
	if (result.$ === 'Ok') {
		var v = result.a;
		return $elm$core$Maybe$Just(v);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Settings$maybe_get = F2(
	function (decoder, settings) {
		var reach = F2(
			function (use_default, at_) {
				var down = reach(use_default);
				if (!at_.b) {
					return decoder;
				} else {
					switch (at_.a.$) {
						case 'Index':
							var i = at_.a.a;
							var rest = at_.b;
							return $elm$json$Json$Decode$oneOf(
								A2(
									$elm$core$List$map,
									$elm$core$Tuple$second,
									A2(
										$elm$core$List$filter,
										$elm$core$Tuple$first,
										_List_fromArray(
											[
												_Utils_Tuple2(
												true,
												A2(
													$elm$json$Json$Decode$index,
													i,
													down(rest))),
												_Utils_Tuple2(
												use_default,
												A2(
													$elm$json$Json$Decode$field,
													'items',
													down(rest)))
											]))));
						case 'Field':
							var k = at_.a.a;
							var rest = at_.b;
							return A2(
								$elm$json$Json$Decode$field,
								k,
								down(rest));
						case 'Key':
							if (!at_.b.b) {
								var k = at_.a.a;
								return function (r) {
									if (r.$ === 'Ok') {
										var a = r.a;
										return $elm$json$Json$Decode$succeed(a);
									} else {
										return $elm$json$Json$Decode$fail('');
									}
								}(
									A2(
										$elm$json$Json$Decode$decodeValue,
										decoder,
										$elm$json$Json$Encode$string(k)));
							} else {
								var k = at_.a.a;
								var rest = at_.b;
								return A2(
									$elm$json$Json$Decode$field,
									k,
									down(rest));
							}
						default:
							var _v2 = at_.a;
							var prop = _v2.a;
							var rest = at_.b;
							return A2(
								$elm$json$Json$Decode$andThen,
								function (i) {
									return A2(
										$elm$json$Json$Decode$index,
										i,
										down(rest));
								},
								$author$project$Settings$decode_index_where(prop));
					}
				}
			});
		var decode_value = A2(reach, false, settings.at);
		var decode_default = A2(reach, true, settings.at);
		return $elm$core$Result$toMaybe(
			function (r) {
				if (r.$ === 'Ok') {
					var v = r.a;
					return $elm$core$Result$Ok(v);
				} else {
					return A2($elm$json$Json$Decode$decodeValue, decode_default, settings.defaults);
				}
			}(
				A2($elm$json$Json$Decode$decodeValue, decode_value, settings.value)));
	});
var $author$project$Settings$get = F3(
	function (decoder, _default, settings) {
		return A2(
			$elm$core$Maybe$withDefault,
			_default,
			A2($author$project$Settings$maybe_get, decoder, settings));
	});
var $elm$json$Json$Encode$null = _Json_encodeNull;
var $elm$json$Json$Decode$string = _Json_decodeString;
var $elm$json$Json$Decode$value = _Json_decodeValue;
var $author$project$Settings$getters = {
	bool: A2($author$project$Settings$get, $elm$json$Json$Decode$bool, false),
	list: A2(
		$author$project$Settings$get,
		$elm$json$Json$Decode$list($elm$json$Json$Decode$value),
		_List_Nil),
	string: A2(
		$author$project$Settings$get,
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					$elm$json$Json$Decode$string,
					A2($elm$json$Json$Decode$map, $elm$core$String$fromFloat, $elm$json$Json$Decode$float)
				])),
		''),
	value: A2($author$project$Settings$get, $elm$json$Json$Decode$value, $elm$json$Json$Encode$null)
};
var $author$project$QuestionEditor$child_part_name = function (kind) {
	switch (kind.$) {
		case 'TopPart':
			return 'p';
		case 'Gap':
			return 'g';
		case 'Step':
			return 's';
		default:
			return 'a';
	}
};
var $author$project$Util$fi = $elm$core$String$fromInt;
var $author$project$QuestionEditor$part_path_toString = A2(
	$elm$core$Basics$composeR,
	$elm$core$List$map(
		function (_v0) {
			var kind = _v0.a;
			var i = _v0.b;
			return _Utils_ap(
				$author$project$QuestionEditor$child_part_name(kind),
				$author$project$Util$fi(i));
		}),
	$elm$core$String$join(''));
var $author$project$QuestionEditor$ask_numbas_about_part = F3(
	function (path, command, param) {
		return $author$project$QuestionEditor$do_ask_numbas(
			{
				command: command,
				key: $elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'part',
							$elm$json$Json$Encode$string(
								$author$project$QuestionEditor$part_path_toString(path)))
						])),
				param: param
			});
	});
var $elm$json$Json$Encode$bool = _Json_wrap;
var $author$project$Settings$field = $author$project$Settings$Field;
var $elm$core$Maybe$map = F2(
	function (f, maybe) {
		if (maybe.$ === 'Just') {
			var value = maybe.a;
			return $elm$core$Maybe$Just(
				f(value));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$core$Basics$not = _Basics_not;
var $author$project$QuestionEditor$part_setting_computed = function () {
	var string = A2(
		$elm$core$Basics$composeR,
		$elm$json$Json$Decode$decodeValue($elm$json$Json$Decode$string),
		$elm$core$Result$toMaybe);
	return _List_fromArray(
		[
			_Utils_Tuple2(
			_List_fromArray(
				[
					$author$project$Settings$field('answer')
				]),
			F2(
				function (path, part) {
					return (part.type_.name === 'jme') ? A2(
						$elm$core$Basics$composeR,
						string,
						$elm$core$Maybe$map(
							function (answer) {
								return A3(
									$author$project$QuestionEditor$ask_numbas_about_part,
									path,
									'is_equation',
									$elm$json$Json$Encode$object(
										_List_fromArray(
											[
												_Utils_Tuple2(
												'expression',
												$elm$json$Json$Encode$string(answer)),
												_Utils_Tuple2(
												'notation',
												$author$project$Settings$getters.value(
													A2($author$project$Settings$atField, 'notation', part.settings)))
											])));
							})) : function (_v0) {
						return $elm$core$Maybe$Nothing;
					};
				})),
			_Utils_Tuple2(
			_List_fromArray(
				[
					$author$project$Settings$field('answer')
				]),
			F2(
				function (path, part) {
					return (part.type_.name === 'jme') ? A2(
						$elm$core$Basics$composeR,
						string,
						$elm$core$Maybe$map(
							function (answer) {
								return A3(
									$author$project$QuestionEditor$ask_numbas_about_part,
									path,
									'findvars',
									$elm$json$Json$Encode$object(
										_List_fromArray(
											[
												_Utils_Tuple2(
												'expression',
												$elm$json$Json$Encode$string(answer)),
												_Utils_Tuple2(
												'notation',
												$author$project$Settings$getters.value(
													A2($author$project$Settings$atField, 'notation', part.settings))),
												_Utils_Tuple2(
												'expandJuxtapositionsSettings',
												$elm$json$Json$Encode$object(
													_List_fromArray(
														[
															_Utils_Tuple2(
															'singleLetterVariables',
															$author$project$Settings$getters.value(
																A2($author$project$Settings$atField, 'singleLetterVariables', part.settings))),
															_Utils_Tuple2(
															'noUnknownFunctions',
															$elm$json$Json$Encode$bool(
																!$author$project$Settings$getters.bool(
																	A2($author$project$Settings$atField, 'allowUnknownFunctions', part.settings)))),
															_Utils_Tuple2(
															'implicitFunctionComposition',
															$author$project$Settings$getters.value(
																A2($author$project$Settings$atField, 'implicitFunctionComposition', part.settings))),
															_Utils_Tuple2(
															'normaliseSubscripts',
															$elm$json$Json$Encode$bool(true))
														])))
											])));
							})) : function (_v1) {
						return $elm$core$Maybe$Nothing;
					};
				})),
			_Utils_Tuple2(
			_List_fromArray(
				[
					$author$project$Settings$field('mustmatchpattern'),
					$author$project$Settings$field('pattern')
				]),
			F2(
				function (path, part) {
					return (part.type_.name === 'jme') ? A2(
						$elm$core$Basics$composeR,
						string,
						$elm$core$Maybe$map(
							function (pattern) {
								return A3(
									$author$project$QuestionEditor$ask_numbas_about_part,
									path,
									'capturedNames',
									$elm$json$Json$Encode$object(
										_List_fromArray(
											[
												_Utils_Tuple2(
												'pattern',
												$elm$json$Json$Encode$string(pattern))
											])));
							})) : function (_v2) {
						return $elm$core$Maybe$Nothing;
					};
				}))
		]);
}();
var $author$project$QuestionEditor$FindVariableReferences = {$: 'FindVariableReferences'};
var $author$project$QuestionEditor$FindVariableReferencesDebouncer = function (a) {
	return {$: 'FindVariableReferencesDebouncer', a: a};
};
var $author$project$QuestionEditor$UpdateQuestion = function (a) {
	return {$: 'UpdateQuestion', a: a};
};
var $elm$core$Basics$always = F2(
	function (a, _v0) {
		return a;
	});
var $Gizra$elm_debouncer$Debouncer$Basic$ProvideInput = function (a) {
	return {$: 'ProvideInput', a: a};
};
var $Gizra$elm_debouncer$Debouncer$Basic$provideInput = $Gizra$elm_debouncer$Debouncer$Basic$ProvideInput;
var $Gizra$elm_debouncer$Debouncer$Messages$provideInput = $Gizra$elm_debouncer$Debouncer$Basic$provideInput;
var $author$project$QuestionEditor$question_changed = A2(
	$elm$core$Task$perform,
	$elm$core$Basics$always(
		$author$project$QuestionEditor$FindVariableReferencesDebouncer(
			$Gizra$elm_debouncer$Debouncer$Messages$provideInput(
				$author$project$QuestionEditor$UpdateQuestion($author$project$QuestionEditor$FindVariableReferences)))),
	$elm$core$Task$succeed(_Utils_Tuple0));
var $author$project$QuestionEditor$Alternative = {$: 'Alternative'};
var $author$project$QuestionEditor$Gap = {$: 'Gap'};
var $author$project$QuestionEditor$Step = {$: 'Step'};
var $author$project$QuestionEditor$TopPart = {$: 'TopPart'};
var $author$project$QuestionEditor$apply_part_container = F2(
	function (fn, pc) {
		var c = pc.a;
		return fn(c);
	});
var $elm$core$Tuple$mapFirst = F2(
	function (func, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			func(x),
			y);
	});
function $author$project$QuestionEditor$cyclic$unwrap_part_container() {
	return $author$project$QuestionEditor$apply_part_container(
		function (c) {
			var handle = F3(
				function (kind, i, part) {
					return _Utils_ap(
						_List_fromArray(
							[
								_Utils_Tuple2(
								_List_fromArray(
									[
										_Utils_Tuple2(kind, i)
									]),
								part)
							]),
						A2(
							$elm$core$List$map,
							$elm$core$Tuple$mapFirst(
								$elm$core$List$cons(
									_Utils_Tuple2(kind, i))),
							$author$project$QuestionEditor$cyclic$unwrap_part_container()(part.children)));
				});
			return A2(
				$elm$core$List$concatMap,
				function (_v0) {
					var kind = _v0.a;
					var getter = _v0.b;
					return A2(
						$elm$core$List$concatMap,
						$elm$core$Basics$identity,
						A2(
							$elm$core$List$indexedMap,
							handle(kind),
							getter(c)));
				},
				_List_fromArray(
					[
						_Utils_Tuple2(
						$author$project$QuestionEditor$TopPart,
						function ($) {
							return $.parts;
						}),
						_Utils_Tuple2(
						$author$project$QuestionEditor$Gap,
						function ($) {
							return $.gaps;
						}),
						_Utils_Tuple2(
						$author$project$QuestionEditor$Step,
						function ($) {
							return $.steps;
						}),
						_Utils_Tuple2(
						$author$project$QuestionEditor$Alternative,
						function ($) {
							return $.alternatives;
						})
					]));
		});
}
try {
	var $author$project$QuestionEditor$unwrap_part_container = $author$project$QuestionEditor$cyclic$unwrap_part_container();
	$author$project$QuestionEditor$cyclic$unwrap_part_container = function () {
		return $author$project$QuestionEditor$unwrap_part_container;
	};
} catch ($) {
	throw 'Some top-level definitions from `QuestionEditor` are causing infinite recursion:\n\n  ┌─────┐\n  │    unwrap_part_container\n  └─────┘\n\nThese errors are very tricky, so read https://elm-lang.org/0.19.2/bad-recursion to learn how to fix it!';}
var $author$project$QuestionEditor$variable_setting_computed = _List_fromArray(
	[
		_Utils_Tuple2(
		_List_fromArray(
			[
				$author$project$Settings$field('templateType')
			]),
		F3(
			function (path, variable, _v0) {
				return $elm$core$Maybe$Just(
					A3(
						$author$project$QuestionEditor$ask_numbas_about_variable,
						path,
						'parse_templateType',
						$elm$json$Json$Encode$object(
							_List_fromArray(
								[
									_Utils_Tuple2('variable', variable.settings.value)
								]))));
			}))
	]);
var $author$project$QuestionEditor$GenerateVariableDebouncer = function (a) {
	return {$: 'GenerateVariableDebouncer', a: a};
};
var $author$project$QuestionEditor$RegenerateVariables = {$: 'RegenerateVariables'};
var $author$project$QuestionEditor$variables_changed = A2(
	$elm$core$Task$perform,
	$elm$core$Basics$always(
		$author$project$QuestionEditor$GenerateVariableDebouncer(
			$Gizra$elm_debouncer$Debouncer$Messages$provideInput(
				$author$project$QuestionEditor$UpdateQuestion($author$project$QuestionEditor$RegenerateVariables)))),
	$elm$core$Task$succeed(_Utils_Tuple0));
var $author$project$QuestionEditor$compute_all = function (model) {
	var question_cmds = _List_fromArray(
		[$author$project$QuestionEditor$variables_changed, $author$project$QuestionEditor$question_changed]);
	var question = model.history.current;
	var all_variables = $elm$core$List$concat(
		A2(
			$elm$core$List$indexedMap,
			F2(
				function (gi, group) {
					return A2(
						$elm$core$List$indexedMap,
						F2(
							function (vi, variable) {
								return _Utils_Tuple2(
									_Utils_Tuple2(gi, vi),
									variable);
							}),
						group.variables);
				}),
			question.variable_groups));
	var variable_cmds = A2(
		$elm$core$List$concatMap,
		function (_v3) {
			var path = _v3.a;
			var variable = _v3.b;
			return A2(
				$elm$core$List$filterMap,
				function (_v4) {
					var ats = _v4.a;
					var fn = _v4.b;
					return A2(
						$elm$core$Maybe$andThen,
						A2(fn, path, variable),
						A2(
							$author$project$Settings$maybe_get,
							$elm$json$Json$Decode$value,
							A2($author$project$Settings$at, ats, variable.settings)));
				},
				$author$project$QuestionEditor$variable_setting_computed);
		},
		all_variables);
	var variable_def_cmds = A2(
		$elm$core$List$map,
		function (_v2) {
			var path = _v2.a;
			var variable = _v2.b;
			var definition = $author$project$Settings$getters.string(
				A2($author$project$Settings$atField, 'definition', variable.settings));
			return A3(
				$author$project$QuestionEditor$ask_numbas_about_variable,
				path,
				'parse_templateType',
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2('variable', variable.settings.value)
						])));
		},
		all_variables);
	var all_parts = $author$project$QuestionEditor$unwrap_part_container(question.parts);
	var part_cmds = A2(
		$elm$core$List$concatMap,
		function (_v0) {
			var path = _v0.a;
			var part = _v0.b;
			return A2(
				$elm$core$List$filterMap,
				function (_v1) {
					var ats = _v1.a;
					var fn = _v1.b;
					return A2(
						$elm$core$Maybe$andThen,
						A2(fn, path, part),
						A2(
							$author$project$Settings$maybe_get,
							$elm$json$Json$Decode$value,
							A2($author$project$Settings$at, ats, part.settings)));
				},
				$author$project$QuestionEditor$part_setting_computed);
		},
		all_parts);
	var cmds = _Utils_ap(
		part_cmds,
		_Utils_ap(
			variable_cmds,
			_Utils_ap(variable_def_cmds, question_cmds)));
	return _Utils_Tuple2(
		model,
		$elm$core$Platform$Cmd$batch(cmds));
};
var $author$project$QuestionEditor$ActiveModelRecord = function (id_acc) {
	return function (generate_variables_debouncer) {
		return function (find_variable_references_debouncer) {
			return function (extension_search) {
				return function (field_search) {
					return function (saving) {
						return function (last_saved) {
							return function (adding_part) {
								return function (drag_variable_state) {
									return function (tab_state) {
										return function (pk) {
											return function (preview) {
												return function (project) {
													return function (author) {
														return function (transfer_ownership_url) {
															return function (move_project_url) {
																return function (licences) {
																	return function (ability_frameworks) {
																		return function (urls) {
																			return function (share) {
																				return function (extensions) {
																					return function (jme_types) {
																						return function (ui) {
																							return function (numbas) {
																								return function (default_settings) {
																									return function (history) {
																										return {ability_frameworks: ability_frameworks, adding_part: adding_part, author: author, default_settings: default_settings, drag_variable_state: drag_variable_state, extension_search: extension_search, extensions: extensions, field_search: field_search, find_variable_references_debouncer: find_variable_references_debouncer, generate_variables_debouncer: generate_variables_debouncer, history: history, id_acc: id_acc, jme_types: jme_types, last_saved: last_saved, licences: licences, move_project_url: move_project_url, numbas: numbas, pk: pk, preview: preview, project: project, saving: saving, share: share, tab_state: tab_state, transfer_ownership_url: transfer_ownership_url, ui: ui, urls: urls};
																									};
																								};
																							};
																						};
																					};
																				};
																			};
																		};
																	};
																};
															};
														};
													};
												};
											};
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$QuestionEditor$Saved = function (a) {
	return {$: 'Saved', a: a};
};
var $elm_community$json_extra$Json$Decode$Extra$andMap = $elm$json$Json$Decode$map2($elm$core$Basics$apR);
var $author$project$QuestionEditor$andThen2 = F3(
	function (fn, a, b) {
		return A2(
			$elm$json$Json$Decode$andThen,
			$elm$core$Basics$identity,
			A3($elm$json$Json$Decode$map2, fn, a, b));
	});
var $elm$json$Json$Decode$at = F2(
	function (fields, decoder) {
		return A3($elm$core$List$foldr, $elm$json$Json$Decode$field, decoder, fields);
	});
var $Gizra$elm_debouncer$Debouncer$Internal$Config = function (a) {
	return {$: 'Config', a: a};
};
var $Gizra$elm_debouncer$Debouncer$Internal$lastInput = F2(
	function (i, o) {
		return $elm$core$Maybe$Just(i);
	});
var $Gizra$elm_debouncer$Debouncer$Internal$manual = $Gizra$elm_debouncer$Debouncer$Internal$Config(
	{accumulator: $Gizra$elm_debouncer$Debouncer$Internal$lastInput, emitWhenUnsettled: $elm$core$Maybe$Nothing, emitWhileUnsettled: $elm$core$Maybe$Nothing, settleWhenQuietFor: $elm$core$Maybe$Nothing});
var $Gizra$elm_debouncer$Debouncer$Basic$manual = $Gizra$elm_debouncer$Debouncer$Internal$manual;
var $Gizra$elm_debouncer$Debouncer$Internal$settleWhenQuietFor = F2(
	function (time, _v0) {
		var config = _v0.a;
		return $Gizra$elm_debouncer$Debouncer$Internal$Config(
			_Utils_update(
				config,
				{settleWhenQuietFor: time}));
	});
var $Gizra$elm_debouncer$Debouncer$Basic$settleWhenQuietFor = $Gizra$elm_debouncer$Debouncer$Internal$settleWhenQuietFor;
var $Gizra$elm_debouncer$Debouncer$Basic$debounce = function (interval) {
	return A2(
		$Gizra$elm_debouncer$Debouncer$Basic$settleWhenQuietFor,
		$elm$core$Maybe$Just(interval),
		$Gizra$elm_debouncer$Debouncer$Basic$manual);
};
var $Gizra$elm_debouncer$Debouncer$Messages$debounce = $Gizra$elm_debouncer$Debouncer$Basic$debounce;
var $author$project$QuestionEditor$AbilityFramework = F4(
	function (pk, name, description, levels) {
		return {description: description, levels: levels, name: name, pk: pk};
	});
var $author$project$QuestionEditor$AbilityLevel = F5(
	function (pk, name, description, start, end) {
		return {description: description, end: end, name: name, pk: pk, start: start};
	});
var $elm$json$Json$Decode$int = _Json_decodeInt;
var $author$project$QuestionEditor$decode_ability_level = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'end', $elm$json$Json$Decode$float),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'start', $elm$json$Json$Decode$float),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'description', $elm$json$Json$Decode$string),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2($elm$json$Json$Decode$field, 'pk', $elm$json$Json$Decode$int),
					$elm$json$Json$Decode$succeed($author$project$QuestionEditor$AbilityLevel))))));
var $author$project$QuestionEditor$decode_ability_framework = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2(
		$elm$json$Json$Decode$field,
		'levels',
		$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_ability_level)),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'description', $elm$json$Json$Decode$string),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'pk', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed($author$project$QuestionEditor$AbilityFramework)))));
var $author$project$QuestionEditor$EditorUrls = F4(
	function (copy, _delete, download, source) {
		return {copy: copy, _delete: _delete, download: download, source: source};
	});
var $author$project$QuestionEditor$decode_editor_urls = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'source', $elm$json$Json$Decode$string),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'download', $elm$json$Json$Decode$string),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'delete', $elm$json$Json$Decode$string),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'copy', $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed($author$project$QuestionEditor$EditorUrls)))));
var $author$project$QuestionEditor$Extension = F9(
	function (name, location, edit_url, can_edit, url, pk, script_url, scripts, stylesheets) {
		return {can_edit: can_edit, edit_url: edit_url, location: location, name: name, pk: pk, script_url: script_url, scripts: scripts, stylesheets: stylesheets, url: url};
	});
var $author$project$QuestionEditor$decode_extension = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2(
		$elm$json$Json$Decode$field,
		'stylesheets',
		$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2(
			$elm$json$Json$Decode$field,
			'scripts',
			$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'script_url', $elm$json$Json$Decode$string),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'pk', $elm$json$Json$Decode$int),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2($elm$json$Json$Decode$field, 'url', $elm$json$Json$Decode$string),
					A2(
						$elm_community$json_extra$Json$Decode$Extra$andMap,
						A2($elm$json$Json$Decode$field, 'can_edit', $elm$json$Json$Decode$bool),
						A2(
							$elm_community$json_extra$Json$Decode$Extra$andMap,
							A2($elm$json$Json$Decode$field, 'edit_url', $elm$json$Json$Decode$string),
							A2(
								$elm_community$json_extra$Json$Decode$Extra$andMap,
								A2($elm$json$Json$Decode$field, 'location', $elm$json$Json$Decode$string),
								A2(
									$elm_community$json_extra$Json$Decode$Extra$andMap,
									A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
									$elm$json$Json$Decode$succeed($author$project$QuestionEditor$Extension))))))))));
var $author$project$QuestionEditor$Licence = F7(
	function (can_modify, can_reuse, can_sell, name, pk, short_name, url) {
		return {can_modify: can_modify, can_reuse: can_reuse, can_sell: can_sell, name: name, pk: pk, short_name: short_name, url: url};
	});
var $author$project$QuestionEditor$decode_licence = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2(
		$elm$json$Json$Decode$field,
		'url',
		A2(
			$elm$json$Json$Decode$andThen,
			function (s) {
				return (s === '') ? $elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing) : $elm$json$Json$Decode$succeed(
					$elm$core$Maybe$Just(s));
			},
			$elm$json$Json$Decode$string)),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'short_name', $elm$json$Json$Decode$string),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'pk', $elm$json$Json$Decode$int),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2($elm$json$Json$Decode$field, 'can_sell', $elm$json$Json$Decode$bool),
					A2(
						$elm_community$json_extra$Json$Decode$Extra$andMap,
						A2($elm$json$Json$Decode$field, 'can_reuse', $elm$json$Json$Decode$bool),
						A2(
							$elm_community$json_extra$Json$Decode$Extra$andMap,
							A2($elm$json$Json$Decode$field, 'can_modify', $elm$json$Json$Decode$bool),
							$elm$json$Json$Decode$succeed($author$project$QuestionEditor$Licence))))))));
var $author$project$QuestionEditor$Preview = F2(
	function (url, target) {
		return {target: target, url: url};
	});
var $author$project$QuestionEditor$decode_preview = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'target', $elm$json$Json$Decode$string),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'url', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$succeed($author$project$QuestionEditor$Preview)));
var $author$project$QuestionEditor$Project = F3(
	function (name, url, breadcrumbs) {
		return {breadcrumbs: breadcrumbs, name: name, url: url};
	});
var $author$project$QuestionEditor$ProjectFolder = F2(
	function (name, url) {
		return {name: name, url: url};
	});
var $author$project$QuestionEditor$decode_project_folder = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'url', $elm$json$Json$Decode$string),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$succeed($author$project$QuestionEditor$ProjectFolder)));
var $author$project$QuestionEditor$decode_project = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2(
		$elm$json$Json$Decode$field,
		'breadcrumbs',
		$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_project_folder)),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'url', $elm$json$Json$Decode$string),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
			$elm$json$Json$Decode$succeed($author$project$QuestionEditor$Project))));
var $author$project$QuestionEditor$Question = F6(
	function (settings, computed, parts, variable_groups, scope, instance) {
		return {computed: computed, instance: instance, parts: parts, scope: scope, settings: settings, variable_groups: variable_groups};
	});
var $author$project$QuestionEditor$PartContainer = function (a) {
	return {$: 'PartContainer', a: a};
};
var $author$project$QuestionEditor$Parts = F4(
	function (parts, gaps, steps, alternatives) {
		return {alternatives: alternatives, gaps: gaps, parts: parts, steps: steps};
	});
var $author$project$QuestionEditor$custom_part_type = {can_be_gap: true, can_be_step: true, description: 'TODO', has_correct_answer: true, has_feedback_icon: true, has_marking_settings: true, has_marks: true, help_url: 'question/parts/custom.html', name: 'custom', nice_name: 'Custom', widget: ''};
var $elm$json$Json$Decode$lazy = function (thunk) {
	return A2(
		$elm$json$Json$Decode$andThen,
		thunk,
		$elm$json$Json$Decode$succeed(_Utils_Tuple0));
};
var $author$project$QuestionEditor$Note = F2(
	function (settings, changed) {
		return {changed: changed, settings: settings};
	});
var $author$project$Settings$fromValue = F2(
	function (defaults, value) {
		return {at: _List_Nil, defaults: defaults, value: value};
	});
var $author$project$QuestionEditor$decode_note = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	$elm$json$Json$Decode$succeed(false),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2(
			$elm$json$Json$Decode$map,
			$author$project$Settings$fromValue($elm$json$Json$Encode$null),
			$elm$json$Json$Decode$value),
		$elm$json$Json$Decode$succeed($author$project$QuestionEditor$Note)));
var $elm$core$Dict$RBEmpty_elm_builtin = {$: 'RBEmpty_elm_builtin'};
var $elm$core$Dict$empty = $elm$core$Dict$RBEmpty_elm_builtin;
var $elm$core$Dict$Black = {$: 'Black'};
var $elm$core$Dict$RBNode_elm_builtin = F5(
	function (a, b, c, d, e) {
		return {$: 'RBNode_elm_builtin', a: a, b: b, c: c, d: d, e: e};
	});
var $elm$core$Dict$Red = {$: 'Red'};
var $elm$core$Dict$balance = F5(
	function (color, key, value, left, right) {
		if ((right.$ === 'RBNode_elm_builtin') && (right.a.$ === 'Red')) {
			var _v1 = right.a;
			var rK = right.b;
			var rV = right.c;
			var rLeft = right.d;
			var rRight = right.e;
			if ((left.$ === 'RBNode_elm_builtin') && (left.a.$ === 'Red')) {
				var _v3 = left.a;
				var lK = left.b;
				var lV = left.c;
				var lLeft = left.d;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Red,
					key,
					value,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					rK,
					rV,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, key, value, left, rLeft),
					rRight);
			}
		} else {
			if ((((left.$ === 'RBNode_elm_builtin') && (left.a.$ === 'Red')) && (left.d.$ === 'RBNode_elm_builtin')) && (left.d.a.$ === 'Red')) {
				var _v5 = left.a;
				var lK = left.b;
				var lV = left.c;
				var _v6 = left.d;
				var _v7 = _v6.a;
				var llK = _v6.b;
				var llV = _v6.c;
				var llLeft = _v6.d;
				var llRight = _v6.e;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Red,
					lK,
					lV,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, llK, llV, llLeft, llRight),
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, key, value, lRight, right));
			} else {
				return A5($elm$core$Dict$RBNode_elm_builtin, color, key, value, left, right);
			}
		}
	});
var $elm$core$Basics$compare = _Utils_compare;
var $elm$core$Dict$insertHelp = F3(
	function (key, value, dict) {
		if (dict.$ === 'RBEmpty_elm_builtin') {
			return A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
		} else {
			var nColor = dict.a;
			var nKey = dict.b;
			var nValue = dict.c;
			var nLeft = dict.d;
			var nRight = dict.e;
			var _v1 = A2($elm$core$Basics$compare, key, nKey);
			switch (_v1.$) {
				case 'LT':
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						A3($elm$core$Dict$insertHelp, key, value, nLeft),
						nRight);
				case 'EQ':
					return A5($elm$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight);
				default:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						nLeft,
						A3($elm$core$Dict$insertHelp, key, value, nRight));
			}
		}
	});
var $elm$core$Dict$insert = F3(
	function (key, value, dict) {
		var _v0 = A3($elm$core$Dict$insertHelp, key, value, dict);
		if ((_v0.$ === 'RBNode_elm_builtin') && (_v0.a.$ === 'Red')) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Dict$fromList = function (assocs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, dict) {
				var key = _v0.a;
				var value = _v0.b;
				return A3($elm$core$Dict$insert, key, value, dict);
			}),
		$elm$core$Dict$empty,
		assocs);
};
var $elm$json$Json$Decode$keyValuePairs = _Json_decodeKeyValuePairs;
var $elm$json$Json$Decode$dict = function (decoder) {
	return A2(
		$elm$json$Json$Decode$map,
		$elm$core$Dict$fromList,
		$elm$json$Json$Decode$keyValuePairs(decoder));
};
var $elm$core$Dict$foldl = F3(
	function (func, acc, dict) {
		foldl:
		while (true) {
			if (dict.$ === 'RBEmpty_elm_builtin') {
				return acc;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldl, func, acc, left)),
					$temp$dict = right;
				func = $temp$func;
				acc = $temp$acc;
				dict = $temp$dict;
				continue foldl;
			}
		}
	});
var $elm$json$Json$Encode$dict = F3(
	function (toKey, toValue, dictionary) {
		return _Json_wrap(
			A3(
				$elm$core$Dict$foldl,
				F3(
					function (key, value, obj) {
						return A3(
							_Json_addField,
							toKey(key),
							toValue(value),
							obj);
					}),
				_Json_emptyObject(_Utils_Tuple0),
				dictionary));
	});
var $author$project$Settings$empty = {
	at: _List_Nil,
	defaults: $elm$json$Json$Encode$object(_List_Nil),
	value: $elm$json$Json$Encode$object(_List_Nil)
};
var $elm$core$Result$withDefault = F2(
	function (def, result) {
		if (result.$ === 'Ok') {
			var a = result.a;
			return a;
		} else {
			return def;
		}
	});
var $author$project$QuestionEditor$get_default_settings = function (at) {
	return A2(
		$elm$core$Basics$composeR,
		$elm$json$Json$Decode$decodeValue(
			A2($elm$json$Json$Decode$at, at, $elm$json$Json$Decode$value)),
		$elm$core$Result$withDefault($elm$json$Json$Encode$null));
};
var $elm$core$Result$map = F2(
	function (func, ra) {
		if (ra.$ === 'Ok') {
			var a = ra.a;
			return $elm$core$Result$Ok(
				func(a));
		} else {
			var e = ra.a;
			return $elm$core$Result$Err(e);
		}
	});
var $elm$core$Result$map2 = F3(
	function (func, ra, rb) {
		if (ra.$ === 'Err') {
			var x = ra.a;
			return $elm$core$Result$Err(x);
		} else {
			var a = ra.a;
			if (rb.$ === 'Err') {
				var x = rb.a;
				return $elm$core$Result$Err(x);
			} else {
				var b = rb.a;
				return $elm$core$Result$Ok(
					A2(func, a, b));
			}
		}
	});
var $elm$core$Dict$union = F2(
	function (t1, t2) {
		return A3($elm$core$Dict$foldl, $elm$core$Dict$insert, t2, t1);
	});
var $author$project$QuestionEditor$new_part = F4(
	function (default_settings, type_, settings, children) {
		var type_defaults = A2(
			$author$project$QuestionEditor$get_default_settings,
			_List_fromArray(
				['part_types', type_.name]),
			default_settings);
		var _true = $elm$json$Json$Encode$bool(true);
		var string = $elm$json$Json$Encode$string('');
		var standard_defaults = A2(
			$author$project$QuestionEditor$get_default_settings,
			_List_fromArray(
				['part']),
			default_settings);
		var notes = A2(
			$elm$core$List$map,
			function (n) {
				return _Utils_update(
					n,
					{changed: true});
			},
			A2(
				$elm$core$Result$withDefault,
				_List_Nil,
				A2(
					$elm$json$Json$Decode$decodeValue,
					A2(
						$elm$json$Json$Decode$at,
						_List_fromArray(
							['customMarkingAlgorithm', 'notes']),
						$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_note)),
					settings)));
		var _float = A2($elm$core$Basics$composeR, $elm$core$String$fromFloat, $elm$json$Json$Encode$string);
		var _false = $elm$json$Json$Encode$bool(false);
		var defaults = A2(
			$elm$core$Result$withDefault,
			$elm$json$Json$Encode$null,
			A2(
				$elm$core$Result$map,
				A2($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$core$Basics$identity),
				A3(
					$elm$core$Result$map2,
					$elm$core$Dict$union,
					A2(
						$elm$json$Json$Decode$decodeValue,
						$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
						standard_defaults),
					A2(
						$elm$json$Json$Decode$decodeValue,
						$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
						type_defaults))));
		var nsettings = A2($author$project$Settings$fromValue, defaults, settings);
		var base_notes = A2(
			$elm$core$Result$withDefault,
			_List_Nil,
			A2(
				$elm$json$Json$Decode$decodeValue,
				$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_note),
				A2(
					$author$project$QuestionEditor$get_default_settings,
					_List_fromArray(
						['marking_algorithms', type_.name]),
					default_settings)));
		var marking_algorithm = {
			base_notes: base_notes,
			notes: _Utils_ap(notes, base_notes)
		};
		return {children: children, computed: $author$project$Settings$empty, marking_algorithm: marking_algorithm, settings: nsettings, type_: type_};
	});
var $author$project$QuestionEditor$standard_part_type = F5(
	function (name, nice_name, description, help_page, widget) {
		return {can_be_gap: true, can_be_step: true, description: description, has_correct_answer: true, has_feedback_icon: true, has_marking_settings: true, has_marks: true, help_url: help_page, name: name, nice_name: nice_name, widget: widget};
	});
var $author$project$QuestionEditor$part_types = _List_fromArray(
	[
		{can_be_gap: false, can_be_step: true, description: 'An information part contains only a prompt and no answer input. It is most often used as a Step to provide a hint for a parent part.', has_correct_answer: false, has_feedback_icon: false, has_marking_settings: false, has_marks: false, help_url: 'information-only', name: 'information', nice_name: 'Information only', widget: ''},
		{can_be_gap: false, can_be_step: false, description: 'Gap-fill parts allow you to include answer inputs inline with the prompt text, instead of at the end of the part.', has_correct_answer: false, has_feedback_icon: true, has_marking_settings: true, has_marks: true, help_url: 'gap-fill', name: 'gapfill', nice_name: 'Gap-fill', widget: ''},
		{can_be_gap: true, can_be_step: true, description: 'An extension part acts as a placeholder for any interactive element added by an extension, or custom code in the question, which awards marks to the student.', has_correct_answer: false, has_feedback_icon: false, has_marking_settings: true, has_marks: true, help_url: 'extension-part', name: 'extension', nice_name: 'Extension', widget: ''},
		A5($author$project$QuestionEditor$standard_part_type, 'jme', 'Mathematical expression', 'Ask the student to enter an algebraic expression, using JME syntax.', 'mathematical-expression', 'jme'),
		A5($author$project$QuestionEditor$standard_part_type, 'numberentry', 'Number entry', 'Ask the student to enter a number.', 'number-entry', 'number'),
		A5($author$project$QuestionEditor$standard_part_type, 'matrix', 'Matrix entry', 'Ask the student to enter a matrix of numbers.', 'matrix-entry', 'matrix'),
		A5($author$project$QuestionEditor$standard_part_type, 'patternmatch', 'Match text pattern', 'Ask the student to enter short, non-mathematical text.', 'match-text-pattern', 'string'),
		A5($author$project$QuestionEditor$standard_part_type, '1_n_2', 'Choose one from a list', 'The student must choose one of several options.', 'multiple-choice', 'radios'),
		A5($author$project$QuestionEditor$standard_part_type, 'm_n_2', 'Choose several from a list', 'The student can choose any of a list of options.', 'multiple-choice', 'checkboxes'),
		A5($author$project$QuestionEditor$standard_part_type, 'm_n_x', 'Match choices with answers', 'The student is presented with a 2D grid of choices and answers. Depending on how the part is set up, they must either match up each choice with an answer, or select any number of choice-answer pairs.', 'multiple-choice', 'm_n_x')
	]);
var $author$project$QuestionEditor$decode_child_parts = function (default_settings) {
	var doer = function (key) {
		return $elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					key,
					$elm$json$Json$Decode$list(
						$elm$json$Json$Decode$lazy(
							function (_v1) {
								return $author$project$QuestionEditor$decode_part(default_settings);
							}))),
					$elm$json$Json$Decode$succeed(_List_Nil)
				]));
	};
	return A2(
		$elm$json$Json$Decode$map,
		$author$project$QuestionEditor$PartContainer,
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			doer('alternatives'),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				doer('steps'),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					doer('gaps'),
					A2(
						$elm_community$json_extra$Json$Decode$Extra$andMap,
						doer('parts'),
						$elm$json$Json$Decode$succeed($author$project$QuestionEditor$Parts))))));
};
var $author$project$QuestionEditor$decode_part = function (default_settings) {
	return A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		$author$project$QuestionEditor$decode_child_parts(default_settings),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			$elm$json$Json$Decode$value,
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2(
					$elm$json$Json$Decode$field,
					'type',
					A2(
						$elm$json$Json$Decode$andThen,
						function (t) {
							var _v0 = $elm$core$List$head(
								A2(
									$elm$core$List$filter,
									A2(
										$elm$core$Basics$composeR,
										function ($) {
											return $.name;
										},
										$elm$core$Basics$eq(t)),
									$author$project$QuestionEditor$part_types));
							if (_v0.$ === 'Just') {
								var type_ = _v0.a;
								return $elm$json$Json$Decode$succeed(type_);
							} else {
								return $elm$json$Json$Decode$succeed($author$project$QuestionEditor$custom_part_type);
							}
						},
						$elm$json$Json$Decode$string)),
				$elm$json$Json$Decode$succeed(
					$author$project$QuestionEditor$new_part(default_settings)))));
};
var $author$project$QuestionEditor$Variable = F8(
	function (id, value, automatically_created, locked, references, computed, settings, template) {
		return {automatically_created: automatically_created, computed: computed, id: id, locked: locked, references: references, settings: settings, template: template, value: value};
	});
var $author$project$QuestionEditor$decode_variable = function (default_settings) {
	var variable_defaults = A2(
		$author$project$QuestionEditor$get_default_settings,
		_List_fromArray(
			['question', 'variables', 'additionalProperties']),
		default_settings);
	return A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'templateType', $elm$json$Json$Decode$string),
					$elm$json$Json$Decode$succeed('anything')
				])),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2(
				$elm$json$Json$Decode$map,
				$author$project$Settings$fromValue(variable_defaults),
				$elm$json$Json$Decode$value),
			$elm$json$Json$Decode$succeed(
				A6($author$project$QuestionEditor$Variable, 0, $elm$core$Maybe$Nothing, false, false, _List_Nil, $author$project$Settings$empty))));
};
var $elm$core$Set$Set_elm_builtin = function (a) {
	return {$: 'Set_elm_builtin', a: a};
};
var $elm$core$Set$empty = $elm$core$Set$Set_elm_builtin($elm$core$Dict$empty);
var $elm$core$Set$insert = F2(
	function (key, _v0) {
		var dict = _v0.a;
		return $elm$core$Set$Set_elm_builtin(
			A3($elm$core$Dict$insert, key, _Utils_Tuple0, dict));
	});
var $elm$core$Set$fromList = function (list) {
	return A3($elm$core$List$foldl, $elm$core$Set$insert, $elm$core$Set$empty, list);
};
var $elm$core$Dict$get = F2(
	function (targetKey, dict) {
		get:
		while (true) {
			if (dict.$ === 'RBEmpty_elm_builtin') {
				return $elm$core$Maybe$Nothing;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var _v1 = A2($elm$core$Basics$compare, targetKey, key);
				switch (_v1.$) {
					case 'LT':
						var $temp$targetKey = targetKey,
							$temp$dict = left;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
					case 'EQ':
						return $elm$core$Maybe$Just(value);
					default:
						var $temp$targetKey = targetKey,
							$temp$dict = right;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
				}
			}
		}
	});
var $author$project$Settings$insert = F3(
	function (k, v, s) {
		var dict = A2(
			$elm$core$Result$withDefault,
			$elm$core$Dict$empty,
			A2(
				$elm$json$Json$Decode$decodeValue,
				$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
				s.value));
		var ndict = A3($elm$core$Dict$insert, k, v, dict);
		return _Utils_update(
			s,
			{
				value: A3($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$core$Basics$identity, ndict)
			});
	});
var $elm$core$Dict$member = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$get, key, dict);
		if (_v0.$ === 'Just') {
			return true;
		} else {
			return false;
		}
	});
var $elm$core$Set$member = F2(
	function (key, _v0) {
		var dict = _v0.a;
		return A2($elm$core$Dict$member, key, dict);
	});
var $author$project$QuestionEditor$name_of = function (thing) {
	return $author$project$Settings$getters.string(
		A2($author$project$Settings$atField, 'name', thing.settings));
};
var $author$project$Settings$no_defaults = function (settings) {
	return _Utils_update(
		settings,
		{defaults: $elm$json$Json$Encode$null});
};
var $elm$core$Dict$values = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, valueList) {
				return A2($elm$core$List$cons, value, valueList);
			}),
		_List_Nil,
		dict);
};
var $author$project$QuestionEditor$decode_question = function (default_settings) {
	return A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A3(
					$elm$json$Json$Decode$map2,
					F2(
						function (group_defs, variable_dict) {
							var groups = A2(
								$elm$core$List$map,
								function (_v1) {
									var name = _v1.a;
									var vnames = _v1.b;
									return {
										locked_name: false,
										name: name,
										variables: A2(
											$elm$core$List$filterMap,
											function (n) {
												return A2($elm$core$Dict$get, n, variable_dict);
											},
											vnames)
									};
								},
								group_defs);
							var grouped_variables = $elm$core$Set$fromList(
								$elm$core$List$concat(
									A2($elm$core$List$map, $elm$core$Tuple$second, group_defs)));
							var ungrouped_variables = A2(
								$elm$core$List$filter,
								function (v) {
									var name = $author$project$QuestionEditor$name_of(v);
									return !A2($elm$core$Set$member, name, grouped_variables);
								},
								$elm$core$Dict$values(variable_dict));
							var ungrouped = {locked_name: true, name: 'Ungrouped variables', variables: ungrouped_variables};
							return A2($elm$core$List$cons, ungrouped, groups);
						}),
					$elm$json$Json$Decode$oneOf(
						_List_fromArray(
							[
								A2(
								$elm$json$Json$Decode$field,
								'variable_groups',
								$elm$json$Json$Decode$list(
									A2(
										$elm_community$json_extra$Json$Decode$Extra$andMap,
										$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
										A2(
											$elm_community$json_extra$Json$Decode$Extra$andMap,
											A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
											$elm$json$Json$Decode$succeed($elm$core$Tuple$pair))))),
								$elm$json$Json$Decode$succeed(_List_Nil)
							])),
					$elm$json$Json$Decode$oneOf(
						_List_fromArray(
							[
								A2(
								$elm$json$Json$Decode$field,
								'variables',
								A2(
									$elm$json$Json$Decode$map,
									A2(
										$elm$core$Basics$composeR,
										$elm$core$Dict$toList,
										A2(
											$elm$core$Basics$composeR,
											$elm$core$List$indexedMap(
												F2(
													function (i, _v2) {
														var k = _v2.a;
														var v = _v2.b;
														return _Utils_Tuple2(
															k,
															_Utils_update(
																v,
																{id: i}));
													})),
											$elm$core$Dict$fromList)),
									$elm$json$Json$Decode$dict(
										$author$project$QuestionEditor$decode_variable(default_settings)))),
								$elm$json$Json$Decode$succeed($elm$core$Dict$empty)
							]))),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					$author$project$QuestionEditor$decode_child_parts(default_settings),
					A2(
						$elm_community$json_extra$Json$Decode$Extra$andMap,
						A2(
							$elm$json$Json$Decode$map,
							$author$project$Settings$fromValue(
								A2(
									$author$project$QuestionEditor$get_default_settings,
									_List_fromArray(
										['question']),
									default_settings)),
							$elm$json$Json$Decode$value),
						$elm$json$Json$Decode$succeed(
							function (settings) {
								var rulesets = A2(
									$elm$core$Maybe$withDefault,
									_List_Nil,
									A2(
										$author$project$Settings$maybe_get,
										A2(
											$elm$json$Json$Decode$map,
											A2(
												$elm$core$Basics$composeR,
												$elm$core$Dict$toList,
												$elm$core$List$map(
													function (_v0) {
														var name = _v0.a;
														var rules = _v0.b;
														return $elm$json$Json$Encode$object(
															_List_fromArray(
																[
																	_Utils_Tuple2(
																	'name',
																	$elm$json$Json$Encode$string(name)),
																	_Utils_Tuple2(
																	'definition',
																	$elm$json$Json$Encode$string(
																		A2($elm$core$String$join, ',', rules)))
																]));
													})),
											$elm$json$Json$Decode$dict(
												$elm$json$Json$Decode$list($elm$json$Json$Decode$string))),
										A2(
											$author$project$Settings$atField,
											'rulesets',
											$author$project$Settings$no_defaults(settings))));
								var computed = A3(
									$author$project$Settings$insert,
									'rulesets',
									A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, rulesets),
									$author$project$Settings$empty);
								return A2($author$project$QuestionEditor$Question, settings, computed);
							}))))));
};
var $author$project$QuestionEditor$ShareTokens = F2(
	function (view, edit) {
		return {edit: edit, view: view};
	});
var $author$project$QuestionEditor$decode_share = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'edit', $elm$json$Json$Decode$string),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'view', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$succeed($author$project$QuestionEditor$ShareTokens)));
var $author$project$Tabber$initial_state = $elm$core$Dict$empty;
var $author$project$Tabber$decode_state = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			$elm$json$Json$Decode$dict($elm$json$Json$Decode$string),
			$elm$json$Json$Decode$succeed($author$project$Tabber$initial_state)
		]));
var $author$project$Ui$UiConfig = F4(
	function (icon_map, csrf_token, help_root, docs_mapping) {
		return {csrf_token: csrf_token, docs_mapping: docs_mapping, help_root: help_root, icon_map: icon_map};
	});
var $elm$core$String$toLower = _String_toLower;
var $elm$html$Html$a = _VirtualDom_node('a');
var $elm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $elm$html$Html$Attributes$attribute = $elm$virtual_dom$VirtualDom$attribute;
var $elm$html$Html$button = _VirtualDom_node('button');
var $elm$html$Html$Attributes$boolProperty = F2(
	function (key, bool) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$bool(bool));
	});
var $elm$html$Html$Attributes$checked = $elm$html$Html$Attributes$boolProperty('checked');
var $elm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$string(string));
	});
var $elm$html$Html$Attributes$class = $elm$html$Html$Attributes$stringProperty('className');
var $elm$html$Html$div = _VirtualDom_node('div');
var $elm$html$Html$Attributes$href = function (url) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'href',
		_VirtualDom_noJavaScriptUri(url));
};
var $elm$html$Html$Attributes$id = $elm$html$Html$Attributes$stringProperty('id');
var $elm$html$Html$input = _VirtualDom_node('input');
var $author$project$Aria$label = $elm$html$Html$Attributes$attribute('aria-label');
var $elm$html$Html$menu = _VirtualDom_node('menu');
var $elm$virtual_dom$VirtualDom$Normal = function (a) {
	return {$: 'Normal', a: a};
};
var $elm$virtual_dom$VirtualDom$on = _VirtualDom_on;
var $elm$html$Html$Events$on = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Normal(decoder));
	});
var $elm$html$Html$Events$targetChecked = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'checked']),
	$elm$json$Json$Decode$bool);
var $elm$html$Html$Events$onCheck = function (tagger) {
	return A2(
		$elm$html$Html$Events$on,
		'change',
		A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetChecked));
};
var $elm$html$Html$p = _VirtualDom_node('p');
var $elm$html$Html$span = _VirtualDom_node('span');
var $elm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $elm$html$Html$text = $elm$virtual_dom$VirtualDom$text;
var $author$project$Ui$sr_only = function (str) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('sr-only')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(str)
			]));
};
var $elm$html$Html$Attributes$target = $elm$html$Html$Attributes$stringProperty('target');
var $elm$html$Html$Attributes$title = $elm$html$Html$Attributes$stringProperty('title');
var $elm$html$Html$Attributes$type_ = $elm$html$Html$Attributes$stringProperty('type');
var $author$project$Ui$ui = function (config) {
	var titled_icon = F2(
		function (name, title) {
			var mpic = A2($elm$core$Dict$get, name, config.icon_map);
			if (mpic.$ === 'Just') {
				var pic = mpic.a;
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('icon'),
							$elm$html$Html$Attributes$title(title)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(pic),
							$elm$html$Html$text(' '),
							$author$project$Ui$sr_only(title)
						]));
			} else {
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('icon missing'),
							$elm$html$Html$Attributes$title(title)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(name),
							$elm$html$Html$text(' '),
							$author$project$Ui$sr_only(title)
						]));
			}
		});
	var styled_text = F2(
		function (kind, content) {
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class(kind)
					]),
				content);
		});
	var inline_help_block = function (content) {
		return A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('help-block inline')
				]),
			content);
	};
	var icon = function (name) {
		var mpic = A2($elm$core$Dict$get, name, config.icon_map);
		if (mpic.$ === 'Just') {
			var pic = mpic.a;
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('icon')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(pic),
						$elm$html$Html$text(' ')
					]));
		} else {
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('icon missing')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(name),
						$elm$html$Html$text(' ')
					]));
		}
	};
	var helplink = F3(
		function (labelled, term, subject) {
			var hint = labelled ? subject : ('Help with ' + subject);
			var _v0 = A2(
				$elm$core$Dict$get,
				$elm$core$String$toLower(term),
				config.docs_mapping);
			if (_v0.$ === 'Just') {
				var term_url = _v0.a;
				return A2(
					$elm$html$Html$a,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$href(
							_Utils_ap(config.help_root, term_url)),
							$elm$html$Html$Attributes$class('helplink'),
							$elm$html$Html$Attributes$target('numbasquickhelp'),
							$author$project$Aria$label(hint),
							$elm$html$Html$Attributes$title(hint)
						]),
					labelled ? _List_fromArray(
						[
							$elm$html$Html$text(hint),
							$elm$html$Html$text(' '),
							icon('help')
						]) : _List_fromArray(
						[
							icon('help')
						]));
			} else {
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('warning')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Unknown docs term: ' + term)
						]));
			}
		});
	var help_block = function (content) {
		return A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('help-block')
				]),
			content);
	};
	var dropdown = F3(
		function (name, label_content, items) {
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$type_('button'),
							$elm$html$Html$Attributes$class('btn'),
							$elm$html$Html$Attributes$id(name + '-dropdown'),
							A2($elm$html$Html$Attributes$attribute, 'popovertarget', name + '-menu')
						]),
					label_content),
					A2(
					$elm$html$Html$menu,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id(name + '-menu'),
							A2($elm$html$Html$Attributes$attribute, 'popover', 'auto')
						]),
					items)
				]);
		});
	var button = F3(
		function (kind, attributes, contents) {
			return A2(
				$elm$html$Html$button,
				_Utils_ap(
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('btn ' + kind),
							$elm$html$Html$Attributes$type_('button')
						]),
					attributes),
				contents);
		});
	var boolean_input = function (o) {
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$input,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$type_('checkbox'),
						$elm$html$Html$Attributes$checked(o.checked),
						$elm$html$Html$Events$onCheck(o.onCheck),
						$elm$html$Html$Attributes$id(o.id)
					]),
				_List_Nil)
			]);
	};
	var alert = F2(
		function (kind, content) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('alert ' + kind)
					]),
				content);
		});
	return {
		alert: alert,
		boolean_input: boolean_input,
		button: button,
		config: config,
		dropdown: dropdown,
		help_block: help_block,
		helplink: helplink(false),
		icon: icon,
		inline_help_block: inline_help_block,
		labelled_helplink: helplink(true),
		styled_text: styled_text,
		titled_icon: titled_icon
	};
};
var $author$project$QuestionEditor$decode_ui = A2(
	$elm$json$Json$Decode$map,
	$author$project$Ui$ui,
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2(
			$elm$json$Json$Decode$field,
			'docs_mapping',
			A2(
				$elm$json$Json$Decode$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Dict$toList,
					A2(
						$elm$core$Basics$composeR,
						$elm$core$List$map(
							$elm$core$Tuple$mapFirst($elm$core$String$toLower)),
						$elm$core$Dict$fromList)),
				$elm$json$Json$Decode$dict($elm$json$Json$Decode$string))),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2(
				$elm$json$Json$Decode$at,
				_List_fromArray(
					['item_json', 'helpURL']),
				$elm$json$Json$Decode$string),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'CSRFToken', $elm$json$Json$Decode$string),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2(
						$elm$json$Json$Decode$at,
						_List_fromArray(
							['item_json', 'icon_map']),
						$elm$json$Json$Decode$dict($elm$json$Json$Decode$string)),
					$elm$json$Json$Decode$succeed($author$project$Ui$UiConfig))))));
var $author$project$QuestionEditor$User = F5(
	function (id, profile_url, name, link, autocomplete_entry) {
		return {autocomplete_entry: autocomplete_entry, id: id, link: link, name: name, profile_url: profile_url};
	});
var $author$project$QuestionEditor$decode_user = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'autocomplete_entry', $elm$json$Json$Decode$string),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'link', $elm$json$Json$Decode$string),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'profile', $elm$json$Json$Decode$string),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$int),
					$elm$json$Json$Decode$succeed($author$project$QuestionEditor$User))))));
var $author$project$QuestionEditor$encode_saved_ability_level = function (_v0) {
	var framework = _v0.a;
	var level = _v0.b;
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'framework',
				$elm$json$Json$Encode$string(framework)),
				_Utils_Tuple2(
				'level',
				$elm$json$Json$Encode$string(level))
			]));
};
var $author$project$FilterList$init = '';
var $author$project$History$init = function (state) {
	return {current: state, future: _List_Nil, past: _List_Nil, small_change: false};
};
var $author$project$Reorder$init_state = {dragging: $elm$core$Maybe$Nothing, dragging_over: $elm$core$Maybe$Nothing};
var $elm$json$Json$Decode$maybe = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder),
				$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
			]));
};
var $author$project$Settings$Index = function (a) {
	return {$: 'Index', a: a};
};
var $elm$core$List$repeatHelp = F3(
	function (result, n, value) {
		repeatHelp:
		while (true) {
			if (n <= 0) {
				return result;
			} else {
				var $temp$result = A2($elm$core$List$cons, value, result),
					$temp$n = n - 1,
					$temp$value = value;
				result = $temp$result;
				n = $temp$n;
				value = $temp$value;
				continue repeatHelp;
			}
		}
	});
var $elm$core$List$repeat = F2(
	function (n, value) {
		return A3($elm$core$List$repeatHelp, _List_Nil, n, value);
	});
var $elm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $elm$core$List$takeReverse = F3(
	function (n, list, kept) {
		takeReverse:
		while (true) {
			if (n <= 0) {
				return kept;
			} else {
				if (!list.b) {
					return kept;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs,
						$temp$kept = A2($elm$core$List$cons, x, kept);
					n = $temp$n;
					list = $temp$list;
					kept = $temp$kept;
					continue takeReverse;
				}
			}
		}
	});
var $elm$core$List$takeTailRec = F2(
	function (n, list) {
		return $elm$core$List$reverse(
			A3($elm$core$List$takeReverse, n, list, _List_Nil));
	});
var $elm$core$List$takeFast = F3(
	function (ctr, n, list) {
		if (n <= 0) {
			return _List_Nil;
		} else {
			var _v0 = _Utils_Tuple2(n, list);
			_v0$1:
			while (true) {
				_v0$5:
				while (true) {
					if (!_v0.b.b) {
						return list;
					} else {
						if (_v0.b.b.b) {
							switch (_v0.a) {
								case 1:
									break _v0$1;
								case 2:
									var _v2 = _v0.b;
									var x = _v2.a;
									var _v3 = _v2.b;
									var y = _v3.a;
									return _List_fromArray(
										[x, y]);
								case 3:
									if (_v0.b.b.b.b) {
										var _v4 = _v0.b;
										var x = _v4.a;
										var _v5 = _v4.b;
										var y = _v5.a;
										var _v6 = _v5.b;
										var z = _v6.a;
										return _List_fromArray(
											[x, y, z]);
									} else {
										break _v0$5;
									}
								default:
									if (_v0.b.b.b.b && _v0.b.b.b.b.b) {
										var _v7 = _v0.b;
										var x = _v7.a;
										var _v8 = _v7.b;
										var y = _v8.a;
										var _v9 = _v8.b;
										var z = _v9.a;
										var _v10 = _v9.b;
										var w = _v10.a;
										var tl = _v10.b;
										return (ctr > 1000) ? A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A2($elm$core$List$takeTailRec, n - 4, tl))))) : A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A3($elm$core$List$takeFast, ctr + 1, n - 4, tl)))));
									} else {
										break _v0$5;
									}
							}
						} else {
							if (_v0.a === 1) {
								break _v0$1;
							} else {
								break _v0$5;
							}
						}
					}
				}
				return list;
			}
			var _v1 = _v0.b;
			var x = _v1.a;
			return _List_fromArray(
				[x]);
		}
	});
var $elm$core$List$take = F2(
	function (n, list) {
		return A3($elm$core$List$takeFast, 0, n, list);
	});
var $elm_community$list_extra$List$Extra$updateAt = F3(
	function (index, fn, list) {
		if (index < 0) {
			return list;
		} else {
			var tail = A2($elm$core$List$drop, index, list);
			if (tail.b) {
				var x = tail.a;
				var xs = tail.b;
				return _Utils_ap(
					A2($elm$core$List$take, index, list),
					A2(
						$elm$core$List$cons,
						fn(x),
						xs));
			} else {
				return list;
			}
		}
	});
var $author$project$Settings$force_updateAt = F4(
	function (i, fn, _default, l) {
		var nl = _Utils_ap(
			l,
			A2(
				$elm$core$List$repeat,
				(i + 1) - $elm$core$List$length(l),
				_default));
		return A3($elm_community$list_extra$List$Extra$updateAt, i, fn, nl);
	});
var $elm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $elm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$elm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $elm$core$Dict$getMin = function (dict) {
	getMin:
	while (true) {
		if ((dict.$ === 'RBNode_elm_builtin') && (dict.d.$ === 'RBNode_elm_builtin')) {
			var left = dict.d;
			var $temp$dict = left;
			dict = $temp$dict;
			continue getMin;
		} else {
			return dict;
		}
	}
};
var $elm$core$Dict$moveRedLeft = function (dict) {
	if (((dict.$ === 'RBNode_elm_builtin') && (dict.d.$ === 'RBNode_elm_builtin')) && (dict.e.$ === 'RBNode_elm_builtin')) {
		if ((dict.e.d.$ === 'RBNode_elm_builtin') && (dict.e.d.a.$ === 'Red')) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var lLeft = _v1.d;
			var lRight = _v1.e;
			var _v2 = dict.e;
			var rClr = _v2.a;
			var rK = _v2.b;
			var rV = _v2.c;
			var rLeft = _v2.d;
			var _v3 = rLeft.a;
			var rlK = rLeft.b;
			var rlV = rLeft.c;
			var rlL = rLeft.d;
			var rlR = rLeft.e;
			var rRight = _v2.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				$elm$core$Dict$Red,
				rlK,
				rlV,
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Black,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, lK, lV, lLeft, lRight),
					rlL),
				A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, rK, rV, rlR, rRight));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v4 = dict.d;
			var lClr = _v4.a;
			var lK = _v4.b;
			var lV = _v4.c;
			var lLeft = _v4.d;
			var lRight = _v4.e;
			var _v5 = dict.e;
			var rClr = _v5.a;
			var rK = _v5.b;
			var rV = _v5.c;
			var rLeft = _v5.d;
			var rRight = _v5.e;
			if (clr.$ === 'Black') {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Black,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Black,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$moveRedRight = function (dict) {
	if (((dict.$ === 'RBNode_elm_builtin') && (dict.d.$ === 'RBNode_elm_builtin')) && (dict.e.$ === 'RBNode_elm_builtin')) {
		if ((dict.d.d.$ === 'RBNode_elm_builtin') && (dict.d.d.a.$ === 'Red')) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var _v2 = _v1.d;
			var _v3 = _v2.a;
			var llK = _v2.b;
			var llV = _v2.c;
			var llLeft = _v2.d;
			var llRight = _v2.e;
			var lRight = _v1.e;
			var _v4 = dict.e;
			var rClr = _v4.a;
			var rK = _v4.b;
			var rV = _v4.c;
			var rLeft = _v4.d;
			var rRight = _v4.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				$elm$core$Dict$Red,
				lK,
				lV,
				A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, llK, llV, llLeft, llRight),
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Black,
					k,
					v,
					lRight,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, rK, rV, rLeft, rRight)));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v5 = dict.d;
			var lClr = _v5.a;
			var lK = _v5.b;
			var lV = _v5.c;
			var lLeft = _v5.d;
			var lRight = _v5.e;
			var _v6 = dict.e;
			var rClr = _v6.a;
			var rK = _v6.b;
			var rV = _v6.c;
			var rLeft = _v6.d;
			var rRight = _v6.e;
			if (clr.$ === 'Black') {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Black,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					$elm$core$Dict$Black,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$removeHelpPrepEQGT = F7(
	function (targetKey, dict, color, key, value, left, right) {
		if ((left.$ === 'RBNode_elm_builtin') && (left.a.$ === 'Red')) {
			var _v1 = left.a;
			var lK = left.b;
			var lV = left.c;
			var lLeft = left.d;
			var lRight = left.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				lK,
				lV,
				lLeft,
				A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Red, key, value, lRight, right));
		} else {
			_v2$2:
			while (true) {
				if ((right.$ === 'RBNode_elm_builtin') && (right.a.$ === 'Black')) {
					if (right.d.$ === 'RBNode_elm_builtin') {
						if (right.d.a.$ === 'Black') {
							var _v3 = right.a;
							var _v4 = right.d;
							var _v5 = _v4.a;
							return $elm$core$Dict$moveRedRight(dict);
						} else {
							break _v2$2;
						}
					} else {
						var _v6 = right.a;
						var _v7 = right.d;
						return $elm$core$Dict$moveRedRight(dict);
					}
				} else {
					break _v2$2;
				}
			}
			return dict;
		}
	});
var $elm$core$Dict$removeMin = function (dict) {
	if ((dict.$ === 'RBNode_elm_builtin') && (dict.d.$ === 'RBNode_elm_builtin')) {
		var color = dict.a;
		var key = dict.b;
		var value = dict.c;
		var left = dict.d;
		var lColor = left.a;
		var lLeft = left.d;
		var right = dict.e;
		if (lColor.$ === 'Black') {
			if ((lLeft.$ === 'RBNode_elm_builtin') && (lLeft.a.$ === 'Red')) {
				var _v3 = lLeft.a;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					key,
					value,
					$elm$core$Dict$removeMin(left),
					right);
			} else {
				var _v4 = $elm$core$Dict$moveRedLeft(dict);
				if (_v4.$ === 'RBNode_elm_builtin') {
					var nColor = _v4.a;
					var nKey = _v4.b;
					var nValue = _v4.c;
					var nLeft = _v4.d;
					var nRight = _v4.e;
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						$elm$core$Dict$removeMin(nLeft),
						nRight);
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			}
		} else {
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				value,
				$elm$core$Dict$removeMin(left),
				right);
		}
	} else {
		return $elm$core$Dict$RBEmpty_elm_builtin;
	}
};
var $elm$core$Dict$removeHelp = F2(
	function (targetKey, dict) {
		if (dict.$ === 'RBEmpty_elm_builtin') {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_cmp(targetKey, key) < 0) {
				if ((left.$ === 'RBNode_elm_builtin') && (left.a.$ === 'Black')) {
					var _v4 = left.a;
					var lLeft = left.d;
					if ((lLeft.$ === 'RBNode_elm_builtin') && (lLeft.a.$ === 'Red')) {
						var _v6 = lLeft.a;
						return A5(
							$elm$core$Dict$RBNode_elm_builtin,
							color,
							key,
							value,
							A2($elm$core$Dict$removeHelp, targetKey, left),
							right);
					} else {
						var _v7 = $elm$core$Dict$moveRedLeft(dict);
						if (_v7.$ === 'RBNode_elm_builtin') {
							var nColor = _v7.a;
							var nKey = _v7.b;
							var nValue = _v7.c;
							var nLeft = _v7.d;
							var nRight = _v7.e;
							return A5(
								$elm$core$Dict$balance,
								nColor,
								nKey,
								nValue,
								A2($elm$core$Dict$removeHelp, targetKey, nLeft),
								nRight);
						} else {
							return $elm$core$Dict$RBEmpty_elm_builtin;
						}
					}
				} else {
					return A5(
						$elm$core$Dict$RBNode_elm_builtin,
						color,
						key,
						value,
						A2($elm$core$Dict$removeHelp, targetKey, left),
						right);
				}
			} else {
				return A2(
					$elm$core$Dict$removeHelpEQGT,
					targetKey,
					A7($elm$core$Dict$removeHelpPrepEQGT, targetKey, dict, color, key, value, left, right));
			}
		}
	});
var $elm$core$Dict$removeHelpEQGT = F2(
	function (targetKey, dict) {
		if (dict.$ === 'RBNode_elm_builtin') {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_eq(targetKey, key)) {
				var _v1 = $elm$core$Dict$getMin(right);
				if (_v1.$ === 'RBNode_elm_builtin') {
					var minKey = _v1.b;
					var minValue = _v1.c;
					return A5(
						$elm$core$Dict$balance,
						color,
						minKey,
						minValue,
						left,
						$elm$core$Dict$removeMin(right));
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			} else {
				return A5(
					$elm$core$Dict$balance,
					color,
					key,
					value,
					left,
					A2($elm$core$Dict$removeHelp, targetKey, right));
			}
		} else {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		}
	});
var $elm$core$Dict$remove = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$removeHelp, key, dict);
		if ((_v0.$ === 'RBNode_elm_builtin') && (_v0.a.$ === 'Red')) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, $elm$core$Dict$Black, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Dict$update = F3(
	function (targetKey, alter, dictionary) {
		var _v0 = alter(
			A2($elm$core$Dict$get, targetKey, dictionary));
		if (_v0.$ === 'Just') {
			var value = _v0.a;
			return A3($elm$core$Dict$insert, targetKey, value, dictionary);
		} else {
			return A2($elm$core$Dict$remove, targetKey, dictionary);
		}
	});
var $author$project$Settings$setAt = F3(
	function (at_, v, settings) {
		var setValue = F2(
			function (aa, ss) {
				setValue:
				while (true) {
					if (!aa.b) {
						return v;
					} else {
						switch (aa.a.$) {
							case 'Index':
								var i = aa.a.a;
								var rest = aa.b;
								return A2(
									$elm$json$Json$Encode$list,
									$elm$core$Basics$identity,
									A4(
										$author$project$Settings$force_updateAt,
										i,
										setValue(rest),
										$elm$json$Json$Encode$null,
										A2(
											$elm$core$Result$withDefault,
											_List_Nil,
											A2(
												$elm$json$Json$Decode$decodeValue,
												$elm$json$Json$Decode$list($elm$json$Json$Decode$value),
												ss))));
							case 'Field':
								var k = aa.a.a;
								var rest = aa.b;
								return A3(
									$elm$json$Json$Encode$dict,
									$elm$core$Basics$identity,
									$elm$core$Basics$identity,
									A3(
										$elm$core$Dict$update,
										k,
										A2(
											$elm$core$Basics$composeR,
											$elm$core$Maybe$withDefault(
												$elm$json$Json$Encode$object(_List_Nil)),
											A2(
												$elm$core$Basics$composeR,
												setValue(rest),
												$elm$core$Maybe$Just)),
										A2(
											$elm$core$Result$withDefault,
											$elm$core$Dict$fromList(_List_Nil),
											A2(
												$elm$json$Json$Decode$decodeValue,
												$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
												ss))));
							case 'Key':
								if (!aa.b.b) {
									var k = aa.a.a;
									var nk = A2(
										$elm$core$Result$withDefault,
										k,
										A2($elm$json$Json$Decode$decodeValue, $elm$json$Json$Decode$string, v));
									return A3(
										$elm$json$Json$Encode$dict,
										$elm$core$Basics$identity,
										$elm$core$Basics$identity,
										$elm$core$Dict$fromList(
											A2(
												$elm$core$List$map,
												function (_v1) {
													var k2 = _v1.a;
													var v2 = _v1.b;
													return _Utils_Tuple2(
														_Utils_eq(k2, k) ? nk : k2,
														v2);
												},
												function (l) {
													return A2(
														$elm$core$List$member,
														k,
														A2($elm$core$List$map, $elm$core$Tuple$first, l)) ? l : _Utils_ap(
														l,
														_List_fromArray(
															[
																_Utils_Tuple2(k, $elm$json$Json$Encode$null)
															]));
												}(
													$elm$core$Dict$toList(
														A2(
															$elm$core$Result$withDefault,
															$elm$core$Dict$fromList(_List_Nil),
															A2(
																$elm$json$Json$Decode$decodeValue,
																$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
																ss)))))));
								} else {
									var k = aa.a.a;
									var rest = aa.b;
									return A3(
										$elm$json$Json$Encode$dict,
										$elm$core$Basics$identity,
										$elm$core$Basics$identity,
										A3(
											$elm$core$Dict$update,
											k,
											A2(
												$elm$core$Basics$composeR,
												$elm$core$Maybe$withDefault(
													$elm$json$Json$Encode$object(_List_Nil)),
												A2(
													$elm$core$Basics$composeR,
													setValue(rest),
													$elm$core$Maybe$Just)),
											A2(
												$elm$core$Result$withDefault,
												$elm$core$Dict$fromList(_List_Nil),
												A2(
													$elm$json$Json$Decode$decodeValue,
													$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
													ss))));
								}
							default:
								var _v2 = aa.a;
								var prop = _v2.a;
								var _default = _v2.b;
								var rest = aa.b;
								var i = A2(
									$elm$core$Result$withDefault,
									0,
									A2(
										$elm$json$Json$Decode$decodeValue,
										$author$project$Settings$decode_index_where(prop),
										ss));
								var nss = A2(
									$elm$json$Json$Encode$list,
									$elm$core$Basics$identity,
									A4(
										$author$project$Settings$force_updateAt,
										i,
										$elm$core$Basics$identity,
										_default,
										A2(
											$elm$core$Result$withDefault,
											_List_Nil,
											A2(
												$elm$json$Json$Decode$decodeValue,
												$elm$json$Json$Decode$list($elm$json$Json$Decode$value),
												ss))));
								var $temp$aa = A2(
									$elm$core$List$cons,
									$author$project$Settings$Index(i),
									rest),
									$temp$ss = nss;
								aa = $temp$aa;
								ss = $temp$ss;
								continue setValue;
						}
					}
				}
			});
		return _Utils_update(
			settings,
			{
				value: A2(setValue, at_, settings.value)
			});
	});
var $elm$core$List$maximum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$max, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$QuestionEditor$set_id_acc = function (model) {
	var question = model.history.current;
	var n = A2(
		$elm$core$Maybe$withDefault,
		0,
		$elm$core$List$maximum(
			A2(
				$elm$core$List$map,
				function ($) {
					return $.id;
				},
				A2(
					$elm$core$List$concatMap,
					function ($) {
						return $.variables;
					},
					question.variable_groups))));
	return _Utils_update(
		model,
		{id_acc: n + 1});
};
var $Gizra$elm_debouncer$Debouncer$Internal$Debouncer = F2(
	function (a, b) {
		return {$: 'Debouncer', a: a, b: b};
	});
var $Gizra$elm_debouncer$Debouncer$Internal$Settled = {$: 'Settled'};
var $Gizra$elm_debouncer$Debouncer$Internal$nothingIfNegative = $elm$core$Maybe$andThen(
	function (num) {
		return (num < 0) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(num);
	});
var $Gizra$elm_debouncer$Debouncer$Internal$sanitizeConfig = function (_v0) {
	var config = _v0.a;
	return $Gizra$elm_debouncer$Debouncer$Internal$Config(
		{
			accumulator: config.accumulator,
			emitWhenUnsettled: $Gizra$elm_debouncer$Debouncer$Internal$nothingIfNegative(config.emitWhenUnsettled),
			emitWhileUnsettled: $Gizra$elm_debouncer$Debouncer$Internal$nothingIfNegative(config.emitWhileUnsettled),
			settleWhenQuietFor: $Gizra$elm_debouncer$Debouncer$Internal$nothingIfNegative(config.settleWhenQuietFor)
		});
};
var $Gizra$elm_debouncer$Debouncer$Internal$toDebouncer = function (config) {
	return A2(
		$Gizra$elm_debouncer$Debouncer$Internal$Debouncer,
		$Gizra$elm_debouncer$Debouncer$Internal$sanitizeConfig(config),
		$Gizra$elm_debouncer$Debouncer$Internal$Settled);
};
var $Gizra$elm_debouncer$Debouncer$Basic$toDebouncer = $Gizra$elm_debouncer$Debouncer$Internal$toDebouncer;
var $Gizra$elm_debouncer$Debouncer$Messages$toDebouncer = $Gizra$elm_debouncer$Debouncer$Basic$toDebouncer;
var $author$project$QuestionEditor$decode_flags = A2(
	$elm$json$Json$Decode$map,
	$author$project$QuestionEditor$set_id_acc,
	A2(
		$elm$json$Json$Decode$andThen,
		function (partial) {
			return A3(
				$author$project$QuestionEditor$andThen2,
				F2(
					function (numbas, default_settings) {
						return A3(
							$elm$json$Json$Decode$map2,
							F2(
								function (q, ability_level_pks) {
									var pk_set = $elm$core$Set$fromList(ability_level_pks);
									var model = function (qq) {
										return A3(
											partial,
											numbas,
											default_settings,
											$author$project$History$init(qq));
									};
									var ability_levels = A2(
										$elm$json$Json$Encode$list,
										$author$project$QuestionEditor$encode_saved_ability_level,
										A2(
											$elm$core$List$map,
											function (_v0) {
												var f = _v0.a;
												var l = _v0.b;
												return _Utils_Tuple2(f.name, l.name);
											},
											A2(
												$elm$core$List$filter,
												A2(
													$elm$core$Basics$composeR,
													$elm$core$Tuple$second,
													A2(
														$elm$core$Basics$composeR,
														function ($) {
															return $.pk;
														},
														function (pk) {
															return A2($elm$core$Set$member, pk, pk_set);
														})),
												A2(
													$elm$core$List$concatMap,
													function (f) {
														return A2(
															$elm$core$List$map,
															$elm$core$Tuple$pair(f),
															f.levels);
													},
													model(q).ability_frameworks))));
									var nq = _Utils_update(
										q,
										{
											settings: A3(
												$author$project$Settings$setAt,
												_List_fromArray(
													[
														$author$project$Settings$field('ability_levels')
													]),
												ability_levels,
												q.settings)
										});
									return model(nq);
								}),
							A2(
								$elm$json$Json$Decode$at,
								_List_fromArray(
									['item_json', 'itemJSON', 'JSONContent']),
								$author$project$QuestionEditor$decode_question(default_settings)),
							A2(
								$elm$json$Json$Decode$at,
								_List_fromArray(
									['item_json', 'itemJSON', 'ability_levels']),
								$elm$json$Json$Decode$list($elm$json$Json$Decode$int)));
					}),
				A2($elm$json$Json$Decode$field, 'Numbas', $elm$json$Json$Decode$value),
				A2($elm$json$Json$Decode$field, 'default_settings', $elm$json$Json$Decode$value));
		},
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			$author$project$QuestionEditor$decode_ui,
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2(
					$elm$json$Json$Decode$field,
					'jme_types',
					$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2(
						$elm$json$Json$Decode$at,
						_List_fromArray(
							['item_json', 'numbasExtensions']),
						$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_extension)),
					A2(
						$elm_community$json_extra$Json$Decode$Extra$andMap,
						A2(
							$elm$json$Json$Decode$at,
							_List_fromArray(
								['item_json', 'share']),
							$author$project$QuestionEditor$decode_share),
						A2(
							$elm_community$json_extra$Json$Decode$Extra$andMap,
							A2(
								$elm$json$Json$Decode$at,
								_List_fromArray(
									['item_json', 'urls']),
								$author$project$QuestionEditor$decode_editor_urls),
							A2(
								$elm_community$json_extra$Json$Decode$Extra$andMap,
								A2(
									$elm$json$Json$Decode$at,
									_List_fromArray(
										['item_json', 'ability_frameworks']),
									$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_ability_framework)),
								A2(
									$elm_community$json_extra$Json$Decode$Extra$andMap,
									A2(
										$elm$json$Json$Decode$at,
										_List_fromArray(
											['item_json', 'licences']),
										$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_licence)),
									A2(
										$elm_community$json_extra$Json$Decode$Extra$andMap,
										A2(
											$elm$json$Json$Decode$at,
											_List_fromArray(
												['item_json', 'move_project_url']),
											$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string)),
										A2(
											$elm_community$json_extra$Json$Decode$Extra$andMap,
											A2(
												$elm$json$Json$Decode$at,
												_List_fromArray(
													['item_json', 'transfer_ownership_url']),
												$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string)),
											A2(
												$elm_community$json_extra$Json$Decode$Extra$andMap,
												A2(
													$elm$json$Json$Decode$at,
													_List_fromArray(
														['item_json', 'itemJSON', 'author']),
													$author$project$QuestionEditor$decode_user),
												A2(
													$elm_community$json_extra$Json$Decode$Extra$andMap,
													A2(
														$elm$json$Json$Decode$at,
														_List_fromArray(
															['item_json', 'project']),
														$author$project$QuestionEditor$decode_project),
													A2(
														$elm_community$json_extra$Json$Decode$Extra$andMap,
														A2(
															$elm$json$Json$Decode$at,
															_List_fromArray(
																['item_json', 'preview']),
															$author$project$QuestionEditor$decode_preview),
														A2(
															$elm_community$json_extra$Json$Decode$Extra$andMap,
															A2(
																$elm$json$Json$Decode$at,
																_List_fromArray(
																	['item_json', 'itemJSON', 'id']),
																$elm$json$Json$Decode$int),
															A2(
																$elm_community$json_extra$Json$Decode$Extra$andMap,
																A2($elm$json$Json$Decode$field, 'tab_state', $author$project$Tabber$decode_state),
																$elm$json$Json$Decode$succeed(
																	A9(
																		$author$project$QuestionEditor$ActiveModelRecord,
																		0,
																		$Gizra$elm_debouncer$Debouncer$Messages$toDebouncer(
																			$Gizra$elm_debouncer$Debouncer$Messages$debounce(500)),
																		$Gizra$elm_debouncer$Debouncer$Messages$toDebouncer(
																			$Gizra$elm_debouncer$Debouncer$Messages$debounce(500)),
																		$author$project$FilterList$init,
																		$author$project$FilterList$init,
																		$author$project$QuestionEditor$Saved(
																			$elm$core$Result$Ok(_Utils_Tuple0)),
																		$elm$core$Maybe$Nothing,
																		$elm$core$Maybe$Nothing,
																		$author$project$Reorder$init_state))))))))))))))))));
var $elm$core$Platform$Cmd$none = $elm$core$Platform$Cmd$batch(_List_Nil);
var $author$project$QuestionEditor$nocmd = function (model) {
	return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
};
var $author$project$QuestionEditor$init = function (flags) {
	return function (r) {
		if (r.$ === 'Ok') {
			var active = r.a;
			return A2(
				$elm$core$Tuple$mapFirst,
				$author$project$QuestionEditor$ActiveModel,
				$author$project$QuestionEditor$compute_all(active));
		} else {
			var err = r.a;
			return $author$project$QuestionEditor$nocmd(
				$author$project$QuestionEditor$ErrorModel(err));
		}
	}(
		A2($elm$json$Json$Decode$decodeValue, $author$project$QuestionEditor$decode_flags, flags));
};
var $author$project$QuestionEditor$AnswerNumbas = function (a) {
	return {$: 'AnswerNumbas', a: a};
};
var $author$project$QuestionEditor$answer_numbas = _Platform_incomingPort('answer_numbas', $elm$json$Json$Decode$value);
var $elm$core$Platform$Sub$batch = _Platform_batch;
var $author$project$QuestionEditor$subscriptions = function (_v0) {
	return $elm$core$Platform$Sub$batch(
		_List_fromArray(
			[
				$author$project$QuestionEditor$answer_numbas($author$project$QuestionEditor$AnswerNumbas)
			]));
};
var $author$project$QuestionEditor$ChangePartSetting = F2(
	function (a, b) {
		return {$: 'ChangePartSetting', a: a, b: b};
	});
var $author$project$QuestionEditor$ChangeQuestionSetting = F2(
	function (a, b) {
		return {$: 'ChangeQuestionSetting', a: a, b: b};
	});
var $author$project$QuestionEditor$ChangeVariableComputed = F2(
	function (a, b) {
		return {$: 'ChangeVariableComputed', a: a, b: b};
	});
var $author$project$QuestionEditor$Changed = {$: 'Changed'};
var $author$project$QuestionEditor$ComputedSetting = {$: 'ComputedSetting'};
var $author$project$QuestionEditor$DragVariable = function (a) {
	return {$: 'DragVariable', a: a};
};
var $author$project$History$NoChange = {$: 'NoChange'};
var $author$project$QuestionEditor$Save = function (a) {
	return {$: 'Save', a: a};
};
var $author$project$QuestionEditor$Saving = function (a) {
	return {$: 'Saving', a: a};
};
var $author$project$QuestionEditor$SetVariableGroups = function (a) {
	return {$: 'SetVariableGroups', a: a};
};
var $author$project$QuestionEditor$UpdatePart = F2(
	function (a, b) {
		return {$: 'UpdatePart', a: a, b: b};
	});
var $author$project$QuestionEditor$UpdateTab = function (a) {
	return {$: 'UpdateTab', a: a};
};
var $author$project$QuestionEditor$UpdateVariable = F2(
	function (a, b) {
		return {$: 'UpdateVariable', a: a, b: b};
	});
var $author$project$History$big_change = F2(
	function (state, history) {
		return _Utils_update(
			history,
			{
				current: state,
				future: _List_Nil,
				past: A2($elm$core$List$cons, history.current, history.past),
				small_change: false
			});
	});
var $elm$core$Process$sleep = _Process_sleep;
var $author$project$Util$delay = F2(
	function (t, msg) {
		return A2(
			$elm$core$Task$perform,
			$elm$core$Basics$always(msg),
			$elm$core$Process$sleep(t));
	});
var $author$project$QuestionEditor$decode_saved_ability_level = A3(
	$elm$json$Json$Decode$map2,
	$elm$core$Tuple$pair,
	A2($elm$json$Json$Decode$field, 'framework', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'level', $elm$json$Json$Decode$string));
var $author$project$QuestionEditor$child_part_kinds = _List_fromArray(
	[
		_Utils_Tuple2('parts', $author$project$QuestionEditor$TopPart),
		_Utils_Tuple2('gaps', $author$project$QuestionEditor$Gap),
		_Utils_Tuple2('steps', $author$project$QuestionEditor$Step),
		_Utils_Tuple2('alternatives', $author$project$QuestionEditor$Alternative)
	]);
var $author$project$QuestionEditor$encode_marking_algorithm = A2(
	$elm$core$Basics$composeR,
	function ($) {
		return $.notes;
	},
	A2(
		$elm$core$Basics$composeR,
		$elm$core$List$filter(
			function ($) {
				return $.changed;
			}),
		A2(
			$elm$core$Basics$composeR,
			$elm$json$Json$Encode$list(
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.settings;
					},
					function ($) {
						return $.value;
					})),
			function (n) {
				return $elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2('notes', n)
						]));
			})));
var $elm$core$Tuple$mapSecond = F2(
	function (func, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			x,
			func(y));
	});
var $elm$core$Basics$neq = _Utils_notEqual;
var $author$project$QuestionEditor$part_getter = function (kind) {
	return $author$project$QuestionEditor$apply_part_container(
		function () {
			switch (kind.$) {
				case 'TopPart':
					return function ($) {
						return $.parts;
					};
				case 'Gap':
					return function ($) {
						return $.gaps;
					};
				case 'Step':
					return function ($) {
						return $.steps;
					};
				default:
					return function ($) {
						return $.alternatives;
					};
			}
		}());
};
var $author$project$QuestionEditor$encode_part = function (part) {
	var notes = A2(
		$elm$core$List$filter,
		function ($) {
			return $.changed;
		},
		part.marking_algorithm.notes);
	var use_custom_algorithm = (!_Utils_eq(notes, _List_Nil)) || (part.type_.name === 'extension');
	var extendBaseMarkingAlgorithm = $author$project$Settings$getters.bool(
		A2($author$project$Settings$atField, 'extendBaseMarkingAlgorithm', part.settings));
	return $elm$json$Json$Encode$object(
		_Utils_ap(
			A3(
				$author$project$Settings$get,
				A2(
					$elm$json$Json$Decode$map,
					$elm$core$Dict$toList,
					$elm$json$Json$Decode$dict($elm$json$Json$Decode$value)),
				_List_Nil,
				part.settings),
			_Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2(
						'type',
						$elm$json$Json$Encode$string(part.type_.name)),
						_Utils_Tuple2(
						'customMarkingAlgorithm',
						$author$project$QuestionEditor$encode_marking_algorithm(part.marking_algorithm)),
						_Utils_Tuple2(
						'extendBaseMarkingAlgorithm',
						$elm$json$Json$Encode$bool((!use_custom_algorithm) || extendBaseMarkingAlgorithm))
					]),
				$author$project$QuestionEditor$encode_part_container(part.children))));
};
var $author$project$QuestionEditor$encode_part_container = function (pc) {
	return A2(
		$elm$core$List$map,
		$elm$core$Tuple$mapSecond(
			$elm$json$Json$Encode$list($author$project$QuestionEditor$encode_part)),
		A2(
			$elm$core$List$map,
			$elm$core$Tuple$mapSecond(
				function (k) {
					return A2($author$project$QuestionEditor$part_getter, k, pc);
				}),
			$author$project$QuestionEditor$child_part_kinds));
};
var $author$project$QuestionEditor$encode_variable = function (variable) {
	return $elm$json$Json$Encode$object(
		A3(
			$author$project$Settings$get,
			A2(
				$elm$json$Json$Decode$map,
				$elm$core$Dict$toList,
				$elm$json$Json$Decode$dict($elm$json$Json$Decode$value)),
			_List_Nil,
			variable.settings));
};
var $author$project$QuestionEditor$encode_question = function (question) {
	return $elm$json$Json$Encode$object(
		_Utils_ap(
			A3(
				$author$project$Settings$get,
				A2(
					$elm$json$Json$Decode$map,
					$elm$core$Dict$toList,
					$elm$json$Json$Decode$dict($elm$json$Json$Decode$value)),
				_List_Nil,
				question.settings),
			_Utils_ap(
				$author$project$QuestionEditor$encode_part_container(question.parts),
				_List_fromArray(
					[
						_Utils_Tuple2(
						'variables',
						$elm$json$Json$Encode$object(
							A2(
								$elm$core$List$map,
								function (v) {
									return _Utils_Tuple2(
										$author$project$QuestionEditor$name_of(v),
										$author$project$QuestionEditor$encode_variable(v));
								},
								A2(
									$elm$core$List$concatMap,
									function ($) {
										return $.variables;
									},
									question.variable_groups))))
					]))));
};
var $author$project$QuestionEditor$numbas_version = 'finer_feedback_settings';
var $author$project$QuestionEditor$encode_model = function (model) {
	var question = model.history.current;
	var qvalue = function (k) {
		return $author$project$Settings$getters.value(
			A2($author$project$Settings$atField, k, question.settings));
	};
	var eq = $author$project$QuestionEditor$encode_question(question);
	var ability_level_dict = $elm$core$Dict$fromList(
		A2(
			$elm$core$List$concatMap,
			function (framework) {
				return A2(
					$elm$core$List$map,
					function (level) {
						return _Utils_Tuple2(
							_Utils_Tuple2(framework.name, level.name),
							level.pk);
					},
					framework.levels);
			},
			model.ability_frameworks));
	var ability_levels = A2(
		$elm$core$List$filterMap,
		function (l) {
			return A2($elm$core$Dict$get, l, ability_level_dict);
		},
		A3(
			$author$project$Settings$get,
			$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_saved_ability_level),
			_List_Nil,
			A2($author$project$Settings$atField, 'ability_levels', question.settings)));
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'content',
				$elm$json$Json$Encode$string(
					'// Numbas version: ' + ($author$project$QuestionEditor$numbas_version + ('\u000A' + A2($elm$json$Json$Encode$encode, 0, eq))))),
				_Utils_Tuple2(
				'ability_levels',
				A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$int, ability_levels)),
				_Utils_Tuple2(
				'extensions',
				A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil)),
				_Utils_Tuple2(
				'metadata',
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'description',
							qvalue('description')),
							_Utils_Tuple2(
							'licence',
							qvalue('licence'))
						]))),
				_Utils_Tuple2(
				'resources',
				A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil)),
				_Utils_Tuple2(
				'tags',
				A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil)),
				_Utils_Tuple2(
				'taxonomy_nodes',
				A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil))
			]));
};
var $author$project$QuestionEditor$find_variable_references_debouncer_config = {
	getDebouncer: function ($) {
		return $.find_variable_references_debouncer;
	},
	mapMsg: $author$project$QuestionEditor$FindVariableReferencesDebouncer,
	setDebouncer: F2(
		function (d, m) {
			return _Utils_update(
				m,
				{find_variable_references_debouncer: d});
		})
};
var $author$project$Util$first_two = function (l) {
	if (l.b && l.b.b) {
		var a = l.a;
		var _v1 = l.b;
		var b = _v1.a;
		return $elm$core$Maybe$Just(
			_Utils_Tuple2(a, b));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm_community$json_extra$Json$Decode$Extra$fromMaybe = F2(
	function (error, val) {
		if (val.$ === 'Just') {
			var v = val.a;
			return $elm$json$Json$Decode$succeed(v);
		} else {
			return $elm$json$Json$Decode$fail(error);
		}
	});
var $elm$core$Platform$Cmd$map = _Platform_map;
var $author$project$History$no_change = F2(
	function (state, history) {
		return _Utils_update(
			history,
			{current: state});
	});
var $elm$parser$Parser$Done = function (a) {
	return {$: 'Done', a: a};
};
var $elm$parser$Parser$Loop = function (a) {
	return {$: 'Loop', a: a};
};
var $elm$parser$Parser$ExpectingInt = {$: 'ExpectingInt'};
var $elm$parser$Parser$Advanced$Parser = function (a) {
	return {$: 'Parser', a: a};
};
var $elm$parser$Parser$Advanced$consumeBase = _Parser_consumeBase;
var $elm$parser$Parser$Advanced$consumeBase16 = _Parser_consumeBase16;
var $elm$parser$Parser$Advanced$Bad = F2(
	function (a, b) {
		return {$: 'Bad', a: a, b: b};
	});
var $elm$parser$Parser$Advanced$Good = F3(
	function (a, b, c) {
		return {$: 'Good', a: a, b: b, c: c};
	});
var $elm$parser$Parser$Advanced$bumpOffset = F2(
	function (newOffset, s) {
		return {col: s.col + (newOffset - s.offset), context: s.context, indent: s.indent, offset: newOffset, row: s.row, src: s.src};
	});
var $elm$parser$Parser$Advanced$chompBase10 = _Parser_chompBase10;
var $elm$parser$Parser$Advanced$isAsciiCode = _Parser_isAsciiCode;
var $elm$core$Basics$negate = function (n) {
	return -n;
};
var $elm$parser$Parser$Advanced$consumeExp = F2(
	function (offset, src) {
		if (A3($elm$parser$Parser$Advanced$isAsciiCode, 101, offset, src) || A3($elm$parser$Parser$Advanced$isAsciiCode, 69, offset, src)) {
			var eOffset = offset + 1;
			var expOffset = (A3($elm$parser$Parser$Advanced$isAsciiCode, 43, eOffset, src) || A3($elm$parser$Parser$Advanced$isAsciiCode, 45, eOffset, src)) ? (eOffset + 1) : eOffset;
			var newOffset = A2($elm$parser$Parser$Advanced$chompBase10, expOffset, src);
			return _Utils_eq(expOffset, newOffset) ? (-newOffset) : newOffset;
		} else {
			return offset;
		}
	});
var $elm$parser$Parser$Advanced$consumeDotAndExp = F2(
	function (offset, src) {
		return A3($elm$parser$Parser$Advanced$isAsciiCode, 46, offset, src) ? A2(
			$elm$parser$Parser$Advanced$consumeExp,
			A2($elm$parser$Parser$Advanced$chompBase10, offset + 1, src),
			src) : A2($elm$parser$Parser$Advanced$consumeExp, offset, src);
	});
var $elm$parser$Parser$Advanced$AddRight = F2(
	function (a, b) {
		return {$: 'AddRight', a: a, b: b};
	});
var $elm$parser$Parser$Advanced$DeadEnd = F4(
	function (row, col, problem, contextStack) {
		return {col: col, contextStack: contextStack, problem: problem, row: row};
	});
var $elm$parser$Parser$Advanced$Empty = {$: 'Empty'};
var $elm$parser$Parser$Advanced$fromState = F2(
	function (s, x) {
		return A2(
			$elm$parser$Parser$Advanced$AddRight,
			$elm$parser$Parser$Advanced$Empty,
			A4($elm$parser$Parser$Advanced$DeadEnd, s.row, s.col, x, s.context));
	});
var $elm$parser$Parser$Advanced$finalizeInt = F5(
	function (invalid, handler, startOffset, _v0, s) {
		var endOffset = _v0.a;
		var n = _v0.b;
		if (handler.$ === 'Err') {
			var x = handler.a;
			return A2(
				$elm$parser$Parser$Advanced$Bad,
				true,
				A2($elm$parser$Parser$Advanced$fromState, s, x));
		} else {
			var toValue = handler.a;
			return _Utils_eq(startOffset, endOffset) ? A2(
				$elm$parser$Parser$Advanced$Bad,
				_Utils_cmp(s.offset, startOffset) < 0,
				A2($elm$parser$Parser$Advanced$fromState, s, invalid)) : A3(
				$elm$parser$Parser$Advanced$Good,
				true,
				toValue(n),
				A2($elm$parser$Parser$Advanced$bumpOffset, endOffset, s));
		}
	});
var $elm$parser$Parser$Advanced$fromInfo = F4(
	function (row, col, x, context) {
		return A2(
			$elm$parser$Parser$Advanced$AddRight,
			$elm$parser$Parser$Advanced$Empty,
			A4($elm$parser$Parser$Advanced$DeadEnd, row, col, x, context));
	});
var $elm$core$String$toFloat = _String_toFloat;
var $elm$parser$Parser$Advanced$finalizeFloat = F6(
	function (invalid, expecting, intSettings, floatSettings, intPair, s) {
		var intOffset = intPair.a;
		var floatOffset = A2($elm$parser$Parser$Advanced$consumeDotAndExp, intOffset, s.src);
		if (floatOffset < 0) {
			return A2(
				$elm$parser$Parser$Advanced$Bad,
				true,
				A4($elm$parser$Parser$Advanced$fromInfo, s.row, s.col - (floatOffset + s.offset), invalid, s.context));
		} else {
			if (_Utils_eq(s.offset, floatOffset)) {
				return A2(
					$elm$parser$Parser$Advanced$Bad,
					false,
					A2($elm$parser$Parser$Advanced$fromState, s, expecting));
			} else {
				if (_Utils_eq(intOffset, floatOffset)) {
					return A5($elm$parser$Parser$Advanced$finalizeInt, invalid, intSettings, s.offset, intPair, s);
				} else {
					if (floatSettings.$ === 'Err') {
						var x = floatSettings.a;
						return A2(
							$elm$parser$Parser$Advanced$Bad,
							true,
							A2($elm$parser$Parser$Advanced$fromState, s, invalid));
					} else {
						var toValue = floatSettings.a;
						var _v1 = $elm$core$String$toFloat(
							A3($elm$core$String$slice, s.offset, floatOffset, s.src));
						if (_v1.$ === 'Nothing') {
							return A2(
								$elm$parser$Parser$Advanced$Bad,
								true,
								A2($elm$parser$Parser$Advanced$fromState, s, invalid));
						} else {
							var n = _v1.a;
							return A3(
								$elm$parser$Parser$Advanced$Good,
								true,
								toValue(n),
								A2($elm$parser$Parser$Advanced$bumpOffset, floatOffset, s));
						}
					}
				}
			}
		}
	});
var $elm$parser$Parser$Advanced$number = function (c) {
	return $elm$parser$Parser$Advanced$Parser(
		function (s) {
			if (A3($elm$parser$Parser$Advanced$isAsciiCode, 48, s.offset, s.src)) {
				var zeroOffset = s.offset + 1;
				var baseOffset = zeroOffset + 1;
				return A3($elm$parser$Parser$Advanced$isAsciiCode, 120, zeroOffset, s.src) ? A5(
					$elm$parser$Parser$Advanced$finalizeInt,
					c.invalid,
					c.hex,
					baseOffset,
					A2($elm$parser$Parser$Advanced$consumeBase16, baseOffset, s.src),
					s) : (A3($elm$parser$Parser$Advanced$isAsciiCode, 111, zeroOffset, s.src) ? A5(
					$elm$parser$Parser$Advanced$finalizeInt,
					c.invalid,
					c.octal,
					baseOffset,
					A3($elm$parser$Parser$Advanced$consumeBase, 8, baseOffset, s.src),
					s) : (A3($elm$parser$Parser$Advanced$isAsciiCode, 98, zeroOffset, s.src) ? A5(
					$elm$parser$Parser$Advanced$finalizeInt,
					c.invalid,
					c.binary,
					baseOffset,
					A3($elm$parser$Parser$Advanced$consumeBase, 2, baseOffset, s.src),
					s) : A6(
					$elm$parser$Parser$Advanced$finalizeFloat,
					c.invalid,
					c.expecting,
					c._int,
					c._float,
					_Utils_Tuple2(zeroOffset, 0),
					s)));
			} else {
				return A6(
					$elm$parser$Parser$Advanced$finalizeFloat,
					c.invalid,
					c.expecting,
					c._int,
					c._float,
					A3($elm$parser$Parser$Advanced$consumeBase, 10, s.offset, s.src),
					s);
			}
		});
};
var $elm$parser$Parser$Advanced$int = F2(
	function (expecting, invalid) {
		return $elm$parser$Parser$Advanced$number(
			{
				binary: $elm$core$Result$Err(invalid),
				expecting: expecting,
				_float: $elm$core$Result$Err(invalid),
				hex: $elm$core$Result$Err(invalid),
				_int: $elm$core$Result$Ok($elm$core$Basics$identity),
				invalid: invalid,
				octal: $elm$core$Result$Err(invalid)
			});
	});
var $elm$parser$Parser$int = A2($elm$parser$Parser$Advanced$int, $elm$parser$Parser$ExpectingInt, $elm$parser$Parser$ExpectingInt);
var $elm$parser$Parser$Advanced$map2 = F3(
	function (func, _v0, _v1) {
		var parseA = _v0.a;
		var parseB = _v1.a;
		return $elm$parser$Parser$Advanced$Parser(
			function (s0) {
				var _v2 = parseA(s0);
				if (_v2.$ === 'Bad') {
					var p = _v2.a;
					var x = _v2.b;
					return A2($elm$parser$Parser$Advanced$Bad, p, x);
				} else {
					var p1 = _v2.a;
					var a = _v2.b;
					var s1 = _v2.c;
					var _v3 = parseB(s1);
					if (_v3.$ === 'Bad') {
						var p2 = _v3.a;
						var x = _v3.b;
						return A2($elm$parser$Parser$Advanced$Bad, p1 || p2, x);
					} else {
						var p2 = _v3.a;
						var b = _v3.b;
						var s2 = _v3.c;
						return A3(
							$elm$parser$Parser$Advanced$Good,
							p1 || p2,
							A2(func, a, b),
							s2);
					}
				}
			});
	});
var $elm$parser$Parser$Advanced$keeper = F2(
	function (parseFunc, parseArg) {
		return A3($elm$parser$Parser$Advanced$map2, $elm$core$Basics$apL, parseFunc, parseArg);
	});
var $elm$parser$Parser$keeper = $elm$parser$Parser$Advanced$keeper;
var $elm$parser$Parser$Advanced$loopHelp = F4(
	function (p, state, callback, s0) {
		loopHelp:
		while (true) {
			var _v0 = callback(state);
			var parse = _v0.a;
			var _v1 = parse(s0);
			if (_v1.$ === 'Good') {
				var p1 = _v1.a;
				var step = _v1.b;
				var s1 = _v1.c;
				if (step.$ === 'Loop') {
					var newState = step.a;
					var $temp$p = p || p1,
						$temp$state = newState,
						$temp$callback = callback,
						$temp$s0 = s1;
					p = $temp$p;
					state = $temp$state;
					callback = $temp$callback;
					s0 = $temp$s0;
					continue loopHelp;
				} else {
					var result = step.a;
					return A3($elm$parser$Parser$Advanced$Good, p || p1, result, s1);
				}
			} else {
				var p1 = _v1.a;
				var x = _v1.b;
				return A2($elm$parser$Parser$Advanced$Bad, p || p1, x);
			}
		}
	});
var $elm$parser$Parser$Advanced$loop = F2(
	function (state, callback) {
		return $elm$parser$Parser$Advanced$Parser(
			function (s) {
				return A4($elm$parser$Parser$Advanced$loopHelp, false, state, callback, s);
			});
	});
var $elm$parser$Parser$Advanced$map = F2(
	function (func, _v0) {
		var parse = _v0.a;
		return $elm$parser$Parser$Advanced$Parser(
			function (s0) {
				var _v1 = parse(s0);
				if (_v1.$ === 'Good') {
					var p = _v1.a;
					var a = _v1.b;
					var s1 = _v1.c;
					return A3(
						$elm$parser$Parser$Advanced$Good,
						p,
						func(a),
						s1);
				} else {
					var p = _v1.a;
					var x = _v1.b;
					return A2($elm$parser$Parser$Advanced$Bad, p, x);
				}
			});
	});
var $elm$parser$Parser$map = $elm$parser$Parser$Advanced$map;
var $elm$parser$Parser$Advanced$Done = function (a) {
	return {$: 'Done', a: a};
};
var $elm$parser$Parser$Advanced$Loop = function (a) {
	return {$: 'Loop', a: a};
};
var $elm$parser$Parser$toAdvancedStep = function (step) {
	if (step.$ === 'Loop') {
		var s = step.a;
		return $elm$parser$Parser$Advanced$Loop(s);
	} else {
		var a = step.a;
		return $elm$parser$Parser$Advanced$Done(a);
	}
};
var $elm$parser$Parser$loop = F2(
	function (state, callback) {
		return A2(
			$elm$parser$Parser$Advanced$loop,
			state,
			function (s) {
				return A2(
					$elm$parser$Parser$map,
					$elm$parser$Parser$toAdvancedStep,
					callback(s));
			});
	});
var $elm$parser$Parser$Advanced$Append = F2(
	function (a, b) {
		return {$: 'Append', a: a, b: b};
	});
var $elm$parser$Parser$Advanced$oneOfHelp = F3(
	function (s0, bag, parsers) {
		oneOfHelp:
		while (true) {
			if (!parsers.b) {
				return A2($elm$parser$Parser$Advanced$Bad, false, bag);
			} else {
				var parse = parsers.a.a;
				var remainingParsers = parsers.b;
				var _v1 = parse(s0);
				if (_v1.$ === 'Good') {
					var step = _v1;
					return step;
				} else {
					var step = _v1;
					var p = step.a;
					var x = step.b;
					if (p) {
						return step;
					} else {
						var $temp$s0 = s0,
							$temp$bag = A2($elm$parser$Parser$Advanced$Append, bag, x),
							$temp$parsers = remainingParsers;
						s0 = $temp$s0;
						bag = $temp$bag;
						parsers = $temp$parsers;
						continue oneOfHelp;
					}
				}
			}
		}
	});
var $elm$parser$Parser$Advanced$oneOf = function (parsers) {
	return $elm$parser$Parser$Advanced$Parser(
		function (s) {
			return A3($elm$parser$Parser$Advanced$oneOfHelp, s, $elm$parser$Parser$Advanced$Empty, parsers);
		});
};
var $elm$parser$Parser$oneOf = $elm$parser$Parser$Advanced$oneOf;
var $elm$parser$Parser$DeadEnd = F3(
	function (row, col, problem) {
		return {col: col, problem: problem, row: row};
	});
var $elm$parser$Parser$problemToDeadEnd = function (p) {
	return A3($elm$parser$Parser$DeadEnd, p.row, p.col, p.problem);
};
var $elm$parser$Parser$Advanced$bagToList = F2(
	function (bag, list) {
		bagToList:
		while (true) {
			switch (bag.$) {
				case 'Empty':
					return list;
				case 'AddRight':
					var bag1 = bag.a;
					var x = bag.b;
					var $temp$bag = bag1,
						$temp$list = A2($elm$core$List$cons, x, list);
					bag = $temp$bag;
					list = $temp$list;
					continue bagToList;
				default:
					var bag1 = bag.a;
					var bag2 = bag.b;
					var $temp$bag = bag1,
						$temp$list = A2($elm$parser$Parser$Advanced$bagToList, bag2, list);
					bag = $temp$bag;
					list = $temp$list;
					continue bagToList;
			}
		}
	});
var $elm$parser$Parser$Advanced$run = F2(
	function (_v0, src) {
		var parse = _v0.a;
		var _v1 = parse(
			{col: 1, context: _List_Nil, indent: 1, offset: 0, row: 1, src: src});
		if (_v1.$ === 'Good') {
			var value = _v1.b;
			return $elm$core$Result$Ok(value);
		} else {
			var bag = _v1.b;
			return $elm$core$Result$Err(
				A2($elm$parser$Parser$Advanced$bagToList, bag, _List_Nil));
		}
	});
var $elm$parser$Parser$run = F2(
	function (parser, source) {
		var _v0 = A2($elm$parser$Parser$Advanced$run, parser, source);
		if (_v0.$ === 'Ok') {
			var a = _v0.a;
			return $elm$core$Result$Ok(a);
		} else {
			var problems = _v0.a;
			return $elm$core$Result$Err(
				A2($elm$core$List$map, $elm$parser$Parser$problemToDeadEnd, problems));
		}
	});
var $elm$parser$Parser$Advanced$succeed = function (a) {
	return $elm$parser$Parser$Advanced$Parser(
		function (s) {
			return A3($elm$parser$Parser$Advanced$Good, false, a, s);
		});
};
var $elm$parser$Parser$succeed = $elm$parser$Parser$Advanced$succeed;
var $elm$parser$Parser$ExpectingSymbol = function (a) {
	return {$: 'ExpectingSymbol', a: a};
};
var $elm$parser$Parser$Advanced$Token = F2(
	function (a, b) {
		return {$: 'Token', a: a, b: b};
	});
var $elm$parser$Parser$Advanced$isSubString = _Parser_isSubString;
var $elm$parser$Parser$Advanced$token = function (_v0) {
	var str = _v0.a;
	var expecting = _v0.b;
	var progress = !$elm$core$String$isEmpty(str);
	return $elm$parser$Parser$Advanced$Parser(
		function (s) {
			var _v1 = A5($elm$parser$Parser$Advanced$isSubString, str, s.offset, s.row, s.col, s.src);
			var newOffset = _v1.a;
			var newRow = _v1.b;
			var newCol = _v1.c;
			return _Utils_eq(newOffset, -1) ? A2(
				$elm$parser$Parser$Advanced$Bad,
				false,
				A2($elm$parser$Parser$Advanced$fromState, s, expecting)) : A3(
				$elm$parser$Parser$Advanced$Good,
				progress,
				_Utils_Tuple0,
				{col: newCol, context: s.context, indent: s.indent, offset: newOffset, row: newRow, src: s.src});
		});
};
var $elm$parser$Parser$Advanced$symbol = $elm$parser$Parser$Advanced$token;
var $elm$parser$Parser$symbol = function (str) {
	return $elm$parser$Parser$Advanced$symbol(
		A2(
			$elm$parser$Parser$Advanced$Token,
			str,
			$elm$parser$Parser$ExpectingSymbol(str)));
};
var $author$project$QuestionEditor$parse_part_path = function () {
	var part_path_parser_help = function (path) {
		return $elm$parser$Parser$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$parser$Parser$keeper,
					A2(
						$elm$parser$Parser$keeper,
						$elm$parser$Parser$succeed(
							F2(
								function (k, n) {
									return $elm$parser$Parser$Loop(
										A2(
											$elm$core$List$cons,
											_Utils_Tuple2(k, n),
											path));
								})),
						$elm$parser$Parser$oneOf(
							A2(
								$elm$core$List$map,
								function (_v0) {
									var s = _v0.a;
									var kind = _v0.b;
									return A2(
										$elm$parser$Parser$map,
										function (_v1) {
											return kind;
										},
										$elm$parser$Parser$symbol(s));
								},
								_List_fromArray(
									[
										_Utils_Tuple2('p', $author$project$QuestionEditor$TopPart),
										_Utils_Tuple2('g', $author$project$QuestionEditor$Gap),
										_Utils_Tuple2('s', $author$project$QuestionEditor$Step),
										_Utils_Tuple2('a', $author$project$QuestionEditor$Alternative)
									])))),
					$elm$parser$Parser$int),
					A2(
					$elm$parser$Parser$map,
					function (_v2) {
						return $elm$parser$Parser$Done(
							$elm$core$List$reverse(path));
					},
					$elm$parser$Parser$succeed(_Utils_Tuple0))
				]));
	};
	var part_path_parser = A2($elm$parser$Parser$loop, _List_Nil, part_path_parser_help);
	return A2(
		$elm$core$Basics$composeR,
		$elm$parser$Parser$run(part_path_parser),
		$elm$core$Result$toMaybe);
}();
var $author$project$History$redo = function (history) {
	var _v0 = history.future;
	if (!_v0.b) {
		return history;
	} else {
		var a = _v0.a;
		var rest = _v0.b;
		return _Utils_update(
			history,
			{
				current: a,
				future: rest,
				past: A2($elm$core$List$cons, history.current, history.past),
				small_change: false
			});
	}
};
var $author$project$QuestionEditor$variable_group_id = function (gi) {
	return 'variable-group-' + $author$project$Util$fi(gi);
};
var $author$project$QuestionEditor$variable_row_id = function (_v0) {
	var gi = _v0.a;
	var i = _v0.b;
	return 'variable-row-' + ($author$project$Util$fi(gi) + ('-' + $author$project$Util$fi(i)));
};
var $author$project$QuestionEditor$variable_tab_id = function (variable) {
	return 'variable-' + $author$project$Util$fi(variable.id);
};
var $author$project$QuestionEditor$reorder_variables_model = function (model) {
	var question = model.history.current;
	var config = {
		group_id: $author$project$QuestionEditor$variable_group_id,
		item_handle_id: function (v) {
			return 'variables-tab-' + $author$project$QuestionEditor$variable_tab_id(v);
		},
		item_id: $author$project$QuestionEditor$variable_row_id
	};
	var collection = A2(
		$elm$core$List$map,
		function (g) {
			return _Utils_Tuple2(g, g.variables);
		},
		question.variable_groups);
	return _Utils_Tuple3(model.drag_variable_state, config, collection);
};
var $author$project$QuestionEditor$FinishedSaving = function (a) {
	return {$: 'FinishedSaving', a: a};
};
var $elm$http$Http$BadStatus_ = F2(
	function (a, b) {
		return {$: 'BadStatus_', a: a, b: b};
	});
var $elm$http$Http$BadUrl_ = function (a) {
	return {$: 'BadUrl_', a: a};
};
var $elm$http$Http$GoodStatus_ = F2(
	function (a, b) {
		return {$: 'GoodStatus_', a: a, b: b};
	});
var $elm$http$Http$NetworkError_ = {$: 'NetworkError_'};
var $elm$http$Http$Receiving = function (a) {
	return {$: 'Receiving', a: a};
};
var $elm$http$Http$Sending = function (a) {
	return {$: 'Sending', a: a};
};
var $elm$http$Http$Timeout_ = {$: 'Timeout_'};
var $elm$core$Maybe$isJust = function (maybe) {
	if (maybe.$ === 'Just') {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Platform$sendToSelf = _Platform_sendToSelf;
var $elm$http$Http$expectBytesResponse = F2(
	function (toMsg, toResult) {
		return A3(
			_Http_expect,
			'arraybuffer',
			_Http_toDataView,
			A2($elm$core$Basics$composeR, toResult, toMsg));
	});
var $elm$http$Http$BadBody = function (a) {
	return {$: 'BadBody', a: a};
};
var $elm$http$Http$BadStatus = function (a) {
	return {$: 'BadStatus', a: a};
};
var $elm$http$Http$BadUrl = function (a) {
	return {$: 'BadUrl', a: a};
};
var $elm$http$Http$NetworkError = {$: 'NetworkError'};
var $elm$http$Http$Timeout = {$: 'Timeout'};
var $elm$core$Result$mapError = F2(
	function (f, result) {
		if (result.$ === 'Ok') {
			var v = result.a;
			return $elm$core$Result$Ok(v);
		} else {
			var e = result.a;
			return $elm$core$Result$Err(
				f(e));
		}
	});
var $elm$http$Http$resolve = F2(
	function (toResult, response) {
		switch (response.$) {
			case 'BadUrl_':
				var url = response.a;
				return $elm$core$Result$Err(
					$elm$http$Http$BadUrl(url));
			case 'Timeout_':
				return $elm$core$Result$Err($elm$http$Http$Timeout);
			case 'NetworkError_':
				return $elm$core$Result$Err($elm$http$Http$NetworkError);
			case 'BadStatus_':
				var metadata = response.a;
				return $elm$core$Result$Err(
					$elm$http$Http$BadStatus(metadata.statusCode));
			default:
				var body = response.b;
				return A2(
					$elm$core$Result$mapError,
					$elm$http$Http$BadBody,
					toResult(body));
		}
	});
var $elm$http$Http$expectWhatever = function (toMsg) {
	return A2(
		$elm$http$Http$expectBytesResponse,
		toMsg,
		$elm$http$Http$resolve(
			function (_v0) {
				return $elm$core$Result$Ok(_Utils_Tuple0);
			}));
};
var $elm$http$Http$Header = F2(
	function (a, b) {
		return {$: 'Header', a: a, b: b};
	});
var $elm$http$Http$header = $elm$http$Http$Header;
var $elm$http$Http$jsonBody = function (value) {
	return A2(
		_Http_pair,
		'application/json',
		A2($elm$json$Json$Encode$encode, 0, value));
};
var $elm$http$Http$Request = function (a) {
	return {$: 'Request', a: a};
};
var $elm$http$Http$State = F2(
	function (reqs, subs) {
		return {reqs: reqs, subs: subs};
	});
var $elm$http$Http$init = $elm$core$Task$succeed(
	A2($elm$http$Http$State, $elm$core$Dict$empty, _List_Nil));
var $elm$core$Process$kill = _Scheduler_kill;
var $elm$core$Process$spawn = _Scheduler_spawn;
var $elm$http$Http$updateReqs = F3(
	function (router, cmds, reqs) {
		updateReqs:
		while (true) {
			if (!cmds.b) {
				return $elm$core$Task$succeed(reqs);
			} else {
				var cmd = cmds.a;
				var otherCmds = cmds.b;
				if (cmd.$ === 'Cancel') {
					var tracker = cmd.a;
					var _v2 = A2($elm$core$Dict$get, tracker, reqs);
					if (_v2.$ === 'Nothing') {
						var $temp$router = router,
							$temp$cmds = otherCmds,
							$temp$reqs = reqs;
						router = $temp$router;
						cmds = $temp$cmds;
						reqs = $temp$reqs;
						continue updateReqs;
					} else {
						var pid = _v2.a;
						return A2(
							$elm$core$Task$andThen,
							function (_v3) {
								return A3(
									$elm$http$Http$updateReqs,
									router,
									otherCmds,
									A2($elm$core$Dict$remove, tracker, reqs));
							},
							$elm$core$Process$kill(pid));
					}
				} else {
					var req = cmd.a;
					return A2(
						$elm$core$Task$andThen,
						function (pid) {
							var _v4 = req.tracker;
							if (_v4.$ === 'Nothing') {
								return A3($elm$http$Http$updateReqs, router, otherCmds, reqs);
							} else {
								var tracker = _v4.a;
								return A3(
									$elm$http$Http$updateReqs,
									router,
									otherCmds,
									A3($elm$core$Dict$insert, tracker, pid, reqs));
							}
						},
						$elm$core$Process$spawn(
							A3(
								_Http_toTask,
								router,
								$elm$core$Platform$sendToApp(router),
								req)));
				}
			}
		}
	});
var $elm$http$Http$onEffects = F4(
	function (router, cmds, subs, state) {
		return A2(
			$elm$core$Task$andThen,
			function (reqs) {
				return $elm$core$Task$succeed(
					A2($elm$http$Http$State, reqs, subs));
			},
			A3($elm$http$Http$updateReqs, router, cmds, state.reqs));
	});
var $elm$http$Http$maybeSend = F4(
	function (router, desiredTracker, progress, _v0) {
		var actualTracker = _v0.a;
		var toMsg = _v0.b;
		return _Utils_eq(desiredTracker, actualTracker) ? $elm$core$Maybe$Just(
			A2(
				$elm$core$Platform$sendToApp,
				router,
				toMsg(progress))) : $elm$core$Maybe$Nothing;
	});
var $elm$http$Http$onSelfMsg = F3(
	function (router, _v0, state) {
		var tracker = _v0.a;
		var progress = _v0.b;
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$filterMap,
					A3($elm$http$Http$maybeSend, router, tracker, progress),
					state.subs)));
	});
var $elm$http$Http$Cancel = function (a) {
	return {$: 'Cancel', a: a};
};
var $elm$http$Http$cmdMap = F2(
	function (func, cmd) {
		if (cmd.$ === 'Cancel') {
			var tracker = cmd.a;
			return $elm$http$Http$Cancel(tracker);
		} else {
			var r = cmd.a;
			return $elm$http$Http$Request(
				{
					allowCookiesFromOtherDomains: r.allowCookiesFromOtherDomains,
					body: r.body,
					expect: A2(_Http_mapExpect, func, r.expect),
					headers: r.headers,
					method: r.method,
					timeout: r.timeout,
					tracker: r.tracker,
					url: r.url
				});
		}
	});
var $elm$http$Http$MySub = F2(
	function (a, b) {
		return {$: 'MySub', a: a, b: b};
	});
var $elm$http$Http$subMap = F2(
	function (func, _v0) {
		var tracker = _v0.a;
		var toMsg = _v0.b;
		return A2(
			$elm$http$Http$MySub,
			tracker,
			A2($elm$core$Basics$composeR, toMsg, func));
	});
_Platform_effectManagers['Http'] = _Platform_createManager($elm$http$Http$init, $elm$http$Http$onEffects, $elm$http$Http$onSelfMsg, $elm$http$Http$cmdMap, $elm$http$Http$subMap);
var $elm$http$Http$command = _Platform_leaf('Http');
var $elm$http$Http$subscription = _Platform_leaf('Http');
var $elm$http$Http$request = function (r) {
	return $elm$http$Http$command(
		$elm$http$Http$Request(
			{allowCookiesFromOtherDomains: false, body: r.body, expect: r.expect, headers: r.headers, method: r.method, timeout: r.timeout, tracker: r.tracker, url: r.url}));
};
var $author$project$QuestionEditor$save_question = F2(
	function (encoded_model, model) {
		return $elm$http$Http$request(
			{
				body: $elm$http$Http$jsonBody(encoded_model),
				expect: $elm$http$Http$expectWhatever($author$project$QuestionEditor$FinishedSaving),
				headers: _List_fromArray(
					[
						A2($elm$http$Http$header, 'X-CSRFToken', model.ui.config.csrf_token)
					]),
				method: 'POST',
				timeout: $elm$core$Maybe$Just(5000),
				tracker: $elm$core$Maybe$Nothing,
				url: ''
			});
	});
var $author$project$History$small_change = F2(
	function (state, history) {
		return history.small_change ? _Utils_update(
			history,
			{current: state}) : _Utils_update(
			history,
			{
				current: state,
				future: _List_Nil,
				past: A2($elm$core$List$cons, history.current, history.past),
				small_change: true
			});
	});
var $author$project$History$undo = function (history) {
	var _v0 = history.past;
	if (!_v0.b) {
		return history;
	} else {
		var a = _v0.a;
		var rest = _v0.b;
		return _Utils_update(
			history,
			{
				current: a,
				future: A2($elm$core$List$cons, history.current, history.future),
				past: rest,
				small_change: false
			});
	}
};
var $Gizra$elm_debouncer$Debouncer$Internal$Check = function (a) {
	return {$: 'Check', a: a};
};
var $Gizra$elm_debouncer$Debouncer$Internal$InputProvidedAt = F2(
	function (a, b) {
		return {$: 'InputProvidedAt', a: a, b: b};
	});
var $Gizra$elm_debouncer$Debouncer$Internal$ManualEmitAt = function (a) {
	return {$: 'ManualEmitAt', a: a};
};
var $Gizra$elm_debouncer$Debouncer$Basic$MsgInternal = function (a) {
	return {$: 'MsgInternal', a: a};
};
var $elm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $elm$time$Time$Name = function (a) {
	return {$: 'Name', a: a};
};
var $elm$time$Time$Offset = function (a) {
	return {$: 'Offset', a: a};
};
var $elm$time$Time$Zone = F2(
	function (a, b) {
		return {$: 'Zone', a: a, b: b};
	});
var $elm$time$Time$customZone = $elm$time$Time$Zone;
var $elm$time$Time$Posix = function (a) {
	return {$: 'Posix', a: a};
};
var $elm$time$Time$millisToPosix = $elm$time$Time$Posix;
var $elm$time$Time$now = _Time_now($elm$time$Time$millisToPosix);
var $elm$time$Time$posixToMillis = function (_v0) {
	var millis = _v0.a;
	return millis;
};
var $Gizra$elm_debouncer$Debouncer$Internal$Unsettled = function (a) {
	return {$: 'Unsettled', a: a};
};
var $Gizra$elm_debouncer$Debouncer$Internal$cancel = function (_v0) {
	var config = _v0.a;
	var state = _v0.b;
	return A2($Gizra$elm_debouncer$Debouncer$Internal$Debouncer, config, $Gizra$elm_debouncer$Debouncer$Internal$Settled);
};
var $elm$core$List$isEmpty = function (xs) {
	if (!xs.b) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$List$partition = F2(
	function (pred, list) {
		var step = F2(
			function (x, _v0) {
				var trues = _v0.a;
				var falses = _v0.b;
				return pred(x) ? _Utils_Tuple2(
					A2($elm$core$List$cons, x, trues),
					falses) : _Utils_Tuple2(
					trues,
					A2($elm$core$List$cons, x, falses));
			});
		return A3(
			$elm$core$List$foldr,
			step,
			_Utils_Tuple2(_List_Nil, _List_Nil),
			list);
	});
var $elm_community$list_extra$List$Extra$uniqueHelp = F4(
	function (f, existing, remaining, accumulator) {
		uniqueHelp:
		while (true) {
			if (!remaining.b) {
				return $elm$core$List$reverse(accumulator);
			} else {
				var first = remaining.a;
				var rest = remaining.b;
				var computedFirst = f(first);
				if (A2($elm$core$List$member, computedFirst, existing)) {
					var $temp$f = f,
						$temp$existing = existing,
						$temp$remaining = rest,
						$temp$accumulator = accumulator;
					f = $temp$f;
					existing = $temp$existing;
					remaining = $temp$remaining;
					accumulator = $temp$accumulator;
					continue uniqueHelp;
				} else {
					var $temp$f = f,
						$temp$existing = A2($elm$core$List$cons, computedFirst, existing),
						$temp$remaining = rest,
						$temp$accumulator = A2($elm$core$List$cons, first, accumulator);
					f = $temp$f;
					existing = $temp$existing;
					remaining = $temp$remaining;
					accumulator = $temp$accumulator;
					continue uniqueHelp;
				}
			}
		}
	});
var $elm_community$list_extra$List$Extra$unique = function (list) {
	return A4($elm_community$list_extra$List$Extra$uniqueHelp, $elm$core$Basics$identity, _List_Nil, list, _List_Nil);
};
var $Gizra$elm_debouncer$Debouncer$Internal$update = F2(
	function (msg, debouncer) {
		var wrappedConfig = debouncer.a;
		var config = wrappedConfig.a;
		var state = debouncer.b;
		switch (msg.$) {
			case 'InputProvidedAt':
				var input = msg.a;
				var time = msg.b;
				var newState = function () {
					if (state.$ === 'Settled') {
						return $Gizra$elm_debouncer$Debouncer$Internal$Unsettled(
							{
								lastEmittedAt: $elm$core$Maybe$Nothing,
								lastInputProvidedAt: time,
								output: A2(config.accumulator, input, $elm$core$Maybe$Nothing),
								unsettledAt: time
							});
					} else {
						var unsettled = state.a;
						return $Gizra$elm_debouncer$Debouncer$Internal$Unsettled(
							_Utils_update(
								unsettled,
								{
									lastInputProvidedAt: time,
									output: A2(config.accumulator, input, unsettled.output)
								}));
					}
				}();
				var newDebouncer = A2($Gizra$elm_debouncer$Debouncer$Internal$Debouncer, wrappedConfig, newState);
				var checks = function () {
					if (state.$ === 'Settled') {
						return $elm_community$list_extra$List$Extra$unique(
							A2(
								$elm$core$List$filterMap,
								$elm$core$Basics$identity,
								_List_fromArray(
									[config.emitWhenUnsettled, config.emitWhileUnsettled, config.settleWhenQuietFor])));
					} else {
						return A2(
							$elm$core$List$filterMap,
							$elm$core$Basics$identity,
							_List_fromArray(
								[config.settleWhenQuietFor]));
					}
				}();
				var _v1 = A2(
					$elm$core$Tuple$mapFirst,
					A2($elm$core$Basics$composeL, $elm$core$Basics$not, $elm$core$List$isEmpty),
					A2(
						$elm$core$List$partition,
						function (interval) {
							return interval <= 0;
						},
						checks));
				var checkNow = _v1.a;
				var checkLater = _v1.b;
				var _v2 = checkNow ? A2(
					$Gizra$elm_debouncer$Debouncer$Internal$update,
					$Gizra$elm_debouncer$Debouncer$Internal$Check(time),
					newDebouncer) : _Utils_Tuple3(newDebouncer, _List_Nil, $elm$core$Maybe$Nothing);
				var checkedDebouncer = _v2.a;
				var checkedIntervals = _v2.b;
				var emit = _v2.c;
				return _Utils_Tuple3(
					checkedDebouncer,
					_Utils_ap(checkedIntervals, checkLater),
					emit);
			case 'ManualCancel':
				return _Utils_Tuple3(
					$Gizra$elm_debouncer$Debouncer$Internal$cancel(debouncer),
					_List_Nil,
					$elm$core$Maybe$Nothing);
			case 'ManualSettle':
				var emit = function () {
					if (state.$ === 'Settled') {
						return $elm$core$Maybe$Nothing;
					} else {
						var unsettled = state.a;
						return unsettled.output;
					}
				}();
				return _Utils_Tuple3(
					$Gizra$elm_debouncer$Debouncer$Internal$cancel(debouncer),
					_List_Nil,
					emit);
			case 'ManualEmitAt':
				var time = msg.a;
				if (state.$ === 'Settled') {
					return _Utils_Tuple3(debouncer, _List_Nil, $elm$core$Maybe$Nothing);
				} else {
					var unsettled = state.a;
					var _v7 = unsettled.output;
					if (_v7.$ === 'Just') {
						var newState = $Gizra$elm_debouncer$Debouncer$Internal$Unsettled(
							_Utils_update(
								unsettled,
								{
									lastEmittedAt: $elm$core$Maybe$Just(time),
									output: $elm$core$Maybe$Nothing
								}));
						var intervals = function () {
							var _v8 = config.emitWhenUnsettled;
							if (_v8.$ === 'Just') {
								var emit = _v8.a;
								return _List_fromArray(
									[emit]);
							} else {
								return _List_Nil;
							}
						}();
						return _Utils_Tuple3(
							A2($Gizra$elm_debouncer$Debouncer$Internal$Debouncer, wrappedConfig, newState),
							intervals,
							unsettled.output);
					} else {
						return _Utils_Tuple3(debouncer, _List_Nil, $elm$core$Maybe$Nothing);
					}
				}
			default:
				var time = msg.a;
				if (state.$ === 'Settled') {
					return _Utils_Tuple3(debouncer, _List_Nil, $elm$core$Maybe$Nothing);
				} else {
					var unsettled = state.a;
					var shouldSettle = A2(
						$elm$core$Maybe$withDefault,
						false,
						A2(
							$elm$core$Maybe$map,
							function (interval) {
								return _Utils_cmp(unsettled.lastInputProvidedAt + interval, time) < 1;
							},
							config.settleWhenQuietFor));
					var becauseEmitWhileUnsettled = function () {
						var _v13 = config.emitWhileUnsettled;
						if (_v13.$ === 'Just') {
							var interval = _v13.a;
							var _v14 = unsettled.lastEmittedAt;
							if (_v14.$ === 'Just') {
								var lastEmittedAt = _v14.a;
								return _Utils_cmp(lastEmittedAt + interval, time) < 1;
							} else {
								return _Utils_cmp(unsettled.unsettledAt + interval, time) < 1;
							}
						} else {
							return false;
						}
					}();
					var becauseEmitWhenUnsettled = function () {
						var _v11 = config.emitWhenUnsettled;
						if (_v11.$ === 'Just') {
							var interval = _v11.a;
							var _v12 = unsettled.lastEmittedAt;
							if (_v12.$ === 'Just') {
								return false;
							} else {
								return _Utils_cmp(unsettled.unsettledAt + interval, time) < 1;
							}
						} else {
							return false;
						}
					}();
					var shouldEmit = (!_Utils_eq(unsettled.output, $elm$core$Maybe$Nothing)) && (shouldSettle || (becauseEmitWhenUnsettled || becauseEmitWhileUnsettled));
					var emit = shouldEmit ? unsettled.output : $elm$core$Maybe$Nothing;
					var intervals = function () {
						if (shouldEmit && (!shouldSettle)) {
							var _v10 = config.emitWhileUnsettled;
							if (_v10.$ === 'Just') {
								var interval = _v10.a;
								return _List_fromArray(
									[interval]);
							} else {
								return _List_Nil;
							}
						} else {
							return _List_Nil;
						}
					}();
					var newState = shouldSettle ? $Gizra$elm_debouncer$Debouncer$Internal$Settled : (shouldEmit ? $Gizra$elm_debouncer$Debouncer$Internal$Unsettled(
						_Utils_update(
							unsettled,
							{
								lastEmittedAt: $elm$core$Maybe$Just(time),
								output: $elm$core$Maybe$Nothing
							})) : state);
					return _Utils_Tuple3(
						A2($Gizra$elm_debouncer$Debouncer$Internal$Debouncer, wrappedConfig, newState),
						intervals,
						emit);
				}
		}
	});
var $Gizra$elm_debouncer$Debouncer$Basic$update = F2(
	function (msg, debouncer) {
		switch (msg.$) {
			case 'ProvideInput':
				var input = msg.a;
				return _Utils_Tuple3(
					debouncer,
					A2(
						$elm$core$Task$perform,
						A2(
							$elm$core$Basics$composeL,
							A2(
								$elm$core$Basics$composeL,
								$Gizra$elm_debouncer$Debouncer$Basic$MsgInternal,
								$Gizra$elm_debouncer$Debouncer$Internal$InputProvidedAt(input)),
							$elm$time$Time$posixToMillis),
						$elm$time$Time$now),
					$elm$core$Maybe$Nothing);
			case 'EmitNow':
				return _Utils_Tuple3(
					debouncer,
					A2(
						$elm$core$Task$perform,
						A2(
							$elm$core$Basics$composeL,
							A2($elm$core$Basics$composeL, $Gizra$elm_debouncer$Debouncer$Basic$MsgInternal, $Gizra$elm_debouncer$Debouncer$Internal$ManualEmitAt),
							$elm$time$Time$posixToMillis),
						$elm$time$Time$now),
					$elm$core$Maybe$Nothing);
			default:
				var subMsg = msg.a;
				var _v1 = A2($Gizra$elm_debouncer$Debouncer$Internal$update, subMsg, debouncer);
				var updatedDebouncer = _v1.a;
				var intervals = _v1.b;
				var output = _v1.c;
				var cmds = $elm$core$Platform$Cmd$batch(
					A2(
						$elm$core$List$map,
						function (interval) {
							return A2(
								$elm$core$Task$perform,
								A2(
									$elm$core$Basics$composeL,
									A2($elm$core$Basics$composeL, $Gizra$elm_debouncer$Debouncer$Basic$MsgInternal, $Gizra$elm_debouncer$Debouncer$Internal$Check),
									$elm$time$Time$posixToMillis),
								A2(
									$elm$core$Task$andThen,
									$elm$core$Basics$always($elm$time$Time$now),
									$elm$core$Process$sleep(interval)));
						},
						intervals));
				return _Utils_Tuple3(updatedDebouncer, cmds, output);
		}
	});
var $Gizra$elm_debouncer$Debouncer$Messages$update = F4(
	function (parentUpdate, config, msg, model) {
		var _v0 = A2(
			$Gizra$elm_debouncer$Debouncer$Basic$update,
			msg,
			config.getDebouncer(model));
		var updatedDebouncer = _v0.a;
		var cmd = _v0.b;
		var output = _v0.c;
		var mappedCmd = A2($elm$core$Platform$Cmd$map, config.mapMsg, cmd);
		var newModel = A2(config.setDebouncer, updatedDebouncer, model);
		return A2(
			$elm$core$Maybe$withDefault,
			_Utils_Tuple2(newModel, mappedCmd),
			A2(
				$elm$core$Maybe$map,
				function (emittedMsg) {
					return A2(
						$elm$core$Tuple$mapSecond,
						function (recursiveCmd) {
							return $elm$core$Platform$Cmd$batch(
								_List_fromArray(
									[mappedCmd, recursiveCmd]));
						},
						A2(parentUpdate, emittedMsg, newModel));
				},
				output));
	});
var $author$project$FilterList$update = function (_v0) {
	return $elm$core$Basics$identity;
};
var $author$project$Reorder$After = {$: 'After'};
var $author$project$Reorder$Before = {$: 'Before'};
var $author$project$Reorder$NoOp = {$: 'NoOp'};
var $author$project$Reorder$SetDragOver = function (a) {
	return {$: 'SetDragOver', a: a};
};
var $elm$core$Task$onError = _Scheduler_onError;
var $elm$core$Task$attempt = F2(
	function (resultToMessage, task) {
		return $elm$core$Task$command(
			$elm$core$Task$Perform(
				A2(
					$elm$core$Task$onError,
					A2(
						$elm$core$Basics$composeL,
						A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
						$elm$core$Result$Err),
					A2(
						$elm$core$Task$andThen,
						A2(
							$elm$core$Basics$composeL,
							A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
							$elm$core$Result$Ok),
						task))));
	});
var $elm$browser$Browser$Dom$focus = _Browser_call('focus');
var $elm_community$list_extra$List$Extra$getAt = F2(
	function (idx, xs) {
		return (idx < 0) ? $elm$core$Maybe$Nothing : $elm$core$List$head(
			A2($elm$core$List$drop, idx, xs));
	});
var $elm$browser$Browser$Dom$getElement = _Browser_getElement;
var $author$project$Reorder$index_things = A2(
	$elm$core$Basics$composeR,
	A2(
		$elm$core$List$foldl,
		F2(
			function (a, _v0) {
				var sn = _v0.a;
				var ol = _v0.b;
				return _Utils_Tuple2(
					sn + $elm$core$List$length(a),
					_Utils_ap(
						ol,
						_List_fromArray(
							[
								A2(
								$elm$core$List$indexedMap,
								F2(
									function (i, b) {
										return _Utils_Tuple2(sn + i, b);
									}),
								a)
							])));
			}),
		_Utils_Tuple2(0, _List_Nil)),
	$elm$core$Tuple$second);
var $elm$core$Maybe$map2 = F3(
	function (func, ma, mb) {
		if (ma.$ === 'Nothing') {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 'Nothing') {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				return $elm$core$Maybe$Just(
					A2(func, a, b));
			}
		}
	});
var $author$project$Reorder$move_up = F2(
	function (i, l) {
		return function (_v6) {
			var ol = _v6.a;
			var carry = _v6.b;
			if (carry.$ === 'Nothing') {
				return ol;
			} else {
				var a = carry.a;
				if (!ol.b) {
					return _List_fromArray(
						[
							_List_fromArray(
							[a])
						]);
				} else {
					var g = ol.a;
					var rest = ol.b;
					return A2(
						$elm$core$List$cons,
						A2($elm$core$List$cons, a, g),
						rest);
				}
			}
		}(
			A3(
				$elm$core$List$foldr,
				F2(
					function (things, _v0) {
						var out = _v0.a;
						var carry = _v0.b;
						var instep = F2(
							function (_v4, _v5) {
								var ti = _v4.a;
								var thing = _v4.b;
								var ot = _v5.a;
								var tcarry = _v5.b;
								if (tcarry.$ === 'Just') {
									var t = tcarry.a;
									return _Utils_Tuple2(
										A2(
											$elm$core$List$cons,
											t,
											A2($elm$core$List$cons, thing, ot)),
										$elm$core$Maybe$Nothing);
								} else {
									return _Utils_eq(ti, i) ? _Utils_Tuple2(
										ot,
										$elm$core$Maybe$Just(thing)) : _Utils_Tuple2(
										A2($elm$core$List$cons, thing, ot),
										$elm$core$Maybe$Nothing);
								}
							});
						var _v1 = A3(
							$elm$core$List$foldr,
							instep,
							_Utils_Tuple2(_List_Nil, carry),
							things);
						var othings = _v1.a;
						var ocarry = _v1.b;
						if (carry.$ === 'Just') {
							var a = carry.a;
							return _Utils_Tuple2(
								A2(
									$elm$core$List$cons,
									_Utils_ap(
										A2($elm$core$List$map, $elm$core$Tuple$second, things),
										_List_fromArray(
											[a])),
									out),
								$elm$core$Maybe$Nothing);
						} else {
							return _Utils_Tuple2(
								A2($elm$core$List$cons, othings, out),
								ocarry);
						}
					}),
				_Utils_Tuple2(_List_Nil, $elm$core$Maybe$Nothing),
				$author$project$Reorder$index_things(l)));
	});
var $author$project$Reorder$nested_reverse = A2(
	$elm$core$Basics$composeR,
	$elm$core$List$map($elm$core$List$reverse),
	$elm$core$List$reverse);
var $elm$core$List$sum = function (numbers) {
	return A3($elm$core$List$foldl, $elm$core$Basics$add, 0, numbers);
};
var $author$project$Reorder$revert_index = F2(
	function (i, c) {
		var total = $elm$core$List$sum(
			A2($elm$core$List$map, $elm$core$List$length, c));
		return (total - i) - 1;
	});
var $author$project$Reorder$move_down = F2(
	function (i, l) {
		return $author$project$Reorder$nested_reverse(
			A2(
				$author$project$Reorder$move_up,
				A2($author$project$Reorder$revert_index, i, l),
				$author$project$Reorder$nested_reverse(l)));
	});
var $author$project$Reorder$move_to_start = F2(
	function (i, l) {
		return function (_v5) {
			var ol = _v5.a;
			var carry = _v5.b;
			if (carry.$ === 'Nothing') {
				return ol;
			} else {
				var a = carry.a;
				if (!ol.b) {
					return _List_fromArray(
						[
							_List_fromArray(
							[a])
						]);
				} else {
					var g = ol.a;
					var rest = ol.b;
					return A2(
						$elm$core$List$cons,
						A2($elm$core$List$cons, a, g),
						rest);
				}
			}
		}(
			A3(
				$elm$core$List$foldr,
				F2(
					function (things, _v0) {
						var out = _v0.a;
						var carry = _v0.b;
						var _v1 = A3(
							$elm$core$List$foldr,
							F2(
								function (_v2, _v3) {
									var ti = _v2.a;
									var thing = _v2.b;
									var ot = _v3.a;
									var tcarry = _v3.b;
									if (tcarry.$ === 'Just') {
										var a = tcarry.a;
										return _Utils_Tuple2(
											A2($elm$core$List$cons, thing, ot),
											tcarry);
									} else {
										return _Utils_eq(ti, i) ? _Utils_Tuple2(
											ot,
											$elm$core$Maybe$Just(thing)) : _Utils_Tuple2(
											A2($elm$core$List$cons, thing, ot),
											$elm$core$Maybe$Nothing);
									}
								}),
							_Utils_Tuple2(_List_Nil, carry),
							things);
						var othings = _v1.a;
						var ocarry = _v1.b;
						return _Utils_Tuple2(
							A2($elm$core$List$cons, othings, out),
							ocarry);
					}),
				_Utils_Tuple2(_List_Nil, $elm$core$Maybe$Nothing),
				$author$project$Reorder$index_things(l)));
	});
var $author$project$Reorder$move_to_end = F2(
	function (i, l) {
		return $author$project$Reorder$nested_reverse(
			A2(
				$author$project$Reorder$move_to_start,
				A2($author$project$Reorder$revert_index, i, l),
				$author$project$Reorder$nested_reverse(l)));
	});
var $author$project$Reorder$move_to_group = F4(
	function (gi, destination, i, l) {
		var il = $author$project$Reorder$index_things(l);
		var irl = A2(
			$elm$core$List$map,
			$elm$core$List$map($elm$core$Tuple$second),
			A2(
				$elm$core$List$map,
				$elm$core$List$filter(
					A2(
						$elm$core$Basics$composeR,
						$elm$core$Tuple$first,
						$elm$core$Basics$neq(i))),
				il));
		var mthing = A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$second,
			$elm$core$List$head(
				A2(
					$elm$core$List$concatMap,
					$elm$core$List$filter(
						A2(
							$elm$core$Basics$composeR,
							$elm$core$Tuple$first,
							$elm$core$Basics$eq(i))),
					il)));
		return A2(
			$elm$core$Maybe$withDefault,
			l,
			A2(
				$elm$core$Maybe$map,
				function (thing) {
					return A3(
						$elm_community$list_extra$List$Extra$updateAt,
						gi,
						function (g) {
							if (destination.$ === 'Before') {
								return A2($elm$core$List$cons, thing, g);
							} else {
								return _Utils_ap(
									g,
									_List_fromArray(
										[thing]));
							}
						},
						irl);
				},
				mthing));
	});
var $elm_community$list_extra$List$Extra$findIndexHelp = F3(
	function (index, predicate, list) {
		findIndexHelp:
		while (true) {
			if (!list.b) {
				return $elm$core$Maybe$Nothing;
			} else {
				var x = list.a;
				var xs = list.b;
				if (predicate(x)) {
					return $elm$core$Maybe$Just(index);
				} else {
					var $temp$index = index + 1,
						$temp$predicate = predicate,
						$temp$list = xs;
					index = $temp$index;
					predicate = $temp$predicate;
					list = $temp$list;
					continue findIndexHelp;
				}
			}
		}
	});
var $elm_community$list_extra$List$Extra$findIndex = $elm_community$list_extra$List$Extra$findIndexHelp(0);
var $author$project$Reorder$insertAt = F3(
	function (i, x, list) {
		return function (_v2) {
			var o = _v2.a;
			var done = _v2.b;
			return (!done) ? _Utils_ap(
				o,
				_List_fromArray(
					[x])) : o;
		}(
			A3(
				$elm$core$List$foldl,
				F2(
					function (_v0, _v1) {
						var j = _v0.a;
						var y = _v0.b;
						var o = _v1.a;
						var done = _v1.b;
						return _Utils_eq(j, i) ? _Utils_Tuple2(
							_Utils_ap(
								o,
								_List_fromArray(
									[x, y])),
							true) : _Utils_Tuple2(
							_Utils_ap(
								o,
								_List_fromArray(
									[y])),
							done);
					}),
				_Utils_Tuple2(_List_Nil, false),
				A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, list)));
	});
var $author$project$Reorder$move_to_index = F4(
	function (_v0, destination, i, l) {
		var gi = _v0.a;
		var rj = _v0.b;
		var il = $author$project$Reorder$index_things(l);
		var irl = A2(
			$elm$core$List$map,
			$elm$core$List$filter(
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Tuple$first,
					$elm$core$Basics$neq(i))),
			il);
		var mthing = $elm$core$List$head(
			A2(
				$elm$core$List$concatMap,
				$elm$core$List$filter(
					A2(
						$elm$core$Basics$composeR,
						$elm$core$Tuple$first,
						$elm$core$Basics$eq(i))),
				il));
		var dj = function () {
			if (destination.$ === 'Before') {
				return rj;
			} else {
				return rj + 1;
			}
		}();
		var gj = A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$map,
				function (group) {
					return A2(
						$elm$core$Maybe$withDefault,
						$elm$core$List$length(group),
						A2(
							$elm_community$list_extra$List$Extra$findIndex,
							A2(
								$elm$core$Basics$composeR,
								$elm$core$Tuple$first,
								$elm$core$Basics$eq(dj)),
							group));
				},
				A2($elm_community$list_extra$List$Extra$getAt, gi, irl)));
		var nl = A2(
			$elm$core$Maybe$withDefault,
			il,
			A2(
				$elm$core$Maybe$map,
				function (thing) {
					return A3(
						$elm_community$list_extra$List$Extra$updateAt,
						gi,
						A2($author$project$Reorder$insertAt, gj, thing),
						irl);
				},
				mthing));
		var j = (_Utils_cmp(i, dj) < 0) ? (dj - 1) : dj;
		return A2(
			$elm$core$List$map,
			$elm$core$List$map($elm$core$Tuple$second),
			nl);
	});
var $author$project$Reorder$nocmd = function (x) {
	return _Utils_Tuple2(x, $elm$core$Platform$Cmd$none);
};
var $author$project$Reorder$update = F2(
	function (msg, _v0) {
		var state = _v0.a;
		var config = _v0.b;
		var collection = _v0.c;
		switch (msg.$) {
			case 'NoOp':
				return $author$project$Reorder$nocmd(
					_Utils_Tuple2(state, collection));
			case 'DragStart':
				var i = msg.a;
				return $author$project$Reorder$nocmd(
					_Utils_Tuple2(
						_Utils_update(
							state,
							{
								dragging: $elm$core$Maybe$Just(i)
							}),
						collection));
			case 'DragEnd':
				var i = msg.a;
				return $author$project$Reorder$nocmd(
					_Utils_Tuple2(
						_Utils_update(
							state,
							{dragging: $elm$core$Maybe$Nothing, dragging_over: $elm$core$Maybe$Nothing}),
						collection));
			case 'DragLeave':
				var t = msg.a;
				return $author$project$Reorder$nocmd(
					_Utils_Tuple2(
						_Utils_update(
							state,
							{
								dragging_over: _Utils_eq(
									A2($elm$core$Maybe$map, $elm$core$Tuple$first, state.dragging_over),
									$elm$core$Maybe$Just(t)) ? $elm$core$Maybe$Nothing : state.dragging_over
							}),
						collection));
			case 'DragOver':
				var target = msg.a;
				var y = msg.b;
				var task = function () {
					var mid = function (el) {
						return el.element.y + (el.element.height / 2);
					};
					var idb = function () {
						if (target.$ === 'DropGroup') {
							var gi = target.a;
							return config.group_id(gi);
						} else {
							var x = target.a;
							return config.item_id(x);
						}
					}();
					return A2(
						$elm$core$Task$map,
						function (eb) {
							return (_Utils_cmp(
								y,
								mid(eb)) < 0) ? $author$project$Reorder$Before : $author$project$Reorder$After;
						},
						$elm$browser$Browser$Dom$getElement(idb));
				}();
				var tmsg = A2(
					$elm$core$Task$map,
					function (d) {
						return $author$project$Reorder$SetDragOver(
							$elm$core$Maybe$Just(
								_Utils_Tuple2(target, d)));
					},
					task);
				var cmd = A2(
					$elm$core$Task$attempt,
					$elm$core$Result$withDefault($author$project$Reorder$NoOp),
					tmsg);
				return _Utils_Tuple2(
					_Utils_Tuple2(state, collection),
					cmd);
			case 'SetDragOver':
				var d = msg.a;
				return $author$project$Reorder$nocmd(
					_Utils_Tuple2(
						_Utils_update(
							state,
							{dragging_over: d}),
						collection));
			case 'Drop':
				var _v3 = A3($elm$core$Maybe$map2, $elm$core$Tuple$pair, state.dragging, state.dragging_over);
				if (_v3.$ === 'Nothing') {
					return $author$project$Reorder$nocmd(
						_Utils_Tuple2(state, collection));
				} else {
					var _v4 = _v3.a;
					var i = _v4.a;
					var _v5 = _v4.b;
					var target = _v5.a;
					var destination = _v5.b;
					var things = A2($elm$core$List$map, $elm$core$Tuple$second, collection);
					var groups = A2($elm$core$List$map, $elm$core$Tuple$first, collection);
					var fn = function () {
						if (target.$ === 'DropGroup') {
							var gi = target.a;
							return $author$project$Reorder$move_to_group(gi);
						} else {
							var _v7 = target.a;
							var gi = _v7.a;
							var j = _v7.b;
							return $author$project$Reorder$move_to_index(
								_Utils_Tuple2(gi, j));
						}
					}();
					var nthings = A3(fn, destination, i, things);
					var ncollection = A3($elm$core$List$map2, $elm$core$Tuple$pair, groups, nthings);
					return $author$project$Reorder$nocmd(
						_Utils_Tuple2(state, ncollection));
				}
			default:
				var i = msg.a;
				var direction = msg.b;
				var things = A2($elm$core$List$map, $elm$core$Tuple$second, collection);
				var mthing = A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$second,
					A2(
						$elm_community$list_extra$List$Extra$getAt,
						i,
						$elm$core$List$concat(
							$author$project$Reorder$index_things(things))));
				var groups = A2($elm$core$List$map, $elm$core$Tuple$first, collection);
				var focus_task = function () {
					if (mthing.$ === 'Just') {
						var thing = mthing.a;
						return A2(
							$elm$core$Task$attempt,
							function (_v10) {
								return $author$project$Reorder$NoOp;
							},
							$elm$browser$Browser$Dom$focus(
								config.item_handle_id(thing)));
					} else {
						return $elm$core$Platform$Cmd$none;
					}
				}();
				var fn = function () {
					switch (direction.$) {
						case 'Previous':
							return $author$project$Reorder$move_up;
						case 'Next':
							return $author$project$Reorder$move_down;
						case 'First':
							return $author$project$Reorder$move_to_start;
						default:
							return $author$project$Reorder$move_to_end;
					}
				}();
				var nthings = A2(fn, i, things);
				var ncollection = A3($elm$core$List$map2, $elm$core$Tuple$pair, groups, nthings);
				return _Utils_Tuple2(
					_Utils_Tuple2(state, ncollection),
					focus_task);
		}
	});
var $author$project$Tabber$NoOp = {$: 'NoOp'};
var $author$project$Tabber$save_tab_state = _Platform_outgoingPort('save_tab_state', $elm$core$Basics$identity);
var $author$project$Tabber$update = F2(
	function (msg, state) {
		if (msg.$ === 'SetTab') {
			var key = msg.a;
			var id = msg.b;
			var nstate = A3($elm$core$Dict$insert, key, id, state);
			return _Utils_Tuple2(
				nstate,
				$elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[
							$author$project$Tabber$save_tab_state(
							A3($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$json$Json$Encode$string, nstate)),
							A2(
							$elm$core$Task$attempt,
							function (_v1) {
								return $author$project$Tabber$NoOp;
							},
							$elm$browser$Browser$Dom$focus(key + ('-tab-' + id)))
						])));
		} else {
			return _Utils_Tuple2(state, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$History$BigChange = {$: 'BigChange'};
var $author$project$QuestionEditor$FinalSetting = {$: 'FinalSetting'};
var $author$project$QuestionEditor$GeneratedPartInfo = function (answer) {
	return {answer: answer};
};
var $author$project$History$SmallChange = {$: 'SmallChange'};
var $author$project$QuestionEditor$VariableGenerationResult = F2(
	function (value, result) {
		return {result: result, value: value};
	});
var $author$project$QuestionEditor$VariablesGenerationResult = F3(
	function (conditionSatisfied, variables, scope) {
		return {conditionSatisfied: conditionSatisfied, scope: scope, variables: variables};
	});
var $author$project$QuestionEditor$map_part_container = function (fn) {
	return $author$project$QuestionEditor$apply_part_container(
		A2($elm$core$Basics$composeR, fn, $author$project$QuestionEditor$PartContainer));
};
var $author$project$QuestionEditor$set_parts = F2(
	function (kind, parts) {
		return $author$project$QuestionEditor$map_part_container(
			function (c) {
				switch (kind.$) {
					case 'TopPart':
						return _Utils_update(
							c,
							{parts: parts});
					case 'Gap':
						return _Utils_update(
							c,
							{gaps: parts});
					case 'Step':
						return _Utils_update(
							c,
							{steps: parts});
					default:
						return _Utils_update(
							c,
							{alternatives: parts});
				}
			});
	});
var $author$project$QuestionEditor$add_part = F3(
	function (kind, p, c) {
		var existing = A2($author$project$QuestionEditor$part_getter, kind, c);
		return A3(
			$author$project$QuestionEditor$set_parts,
			kind,
			_Utils_ap(
				existing,
				_List_fromArray(
					[p])),
			c);
	});
var $author$project$QuestionEditor$update_part_container = F3(
	function (path, fn, container) {
		if (!path.b) {
			return fn(container);
		} else {
			var _v1 = path.a;
			var kind = _v1.a;
			var i = _v1.b;
			var rest = path.b;
			var list = A2($author$project$QuestionEditor$part_getter, kind, container);
			var nlist = A3(
				$elm_community$list_extra$List$Extra$updateAt,
				i,
				function (p) {
					return _Utils_update(
						p,
						{
							children: A3($author$project$QuestionEditor$update_part_container, rest, fn, p.children)
						});
				},
				list);
			return A3($author$project$QuestionEditor$set_parts, kind, nlist, container);
		}
	});
var $author$project$QuestionEditor$add_part_at = F3(
	function (path, kind, part) {
		return A2(
			$author$project$QuestionEditor$update_part_container,
			path,
			A2($author$project$QuestionEditor$add_part, kind, part));
	});
var $author$project$Settings$address_item_to_string = function (item) {
	switch (item.$) {
		case 'Field':
			var f = item.a;
			return f;
		case 'Key':
			var f = item.a;
			return f;
		case 'Index':
			var i = item.a;
			return $elm$core$String$fromInt(i);
		default:
			return '';
	}
};
var $author$project$Settings$address_to_string = A2(
	$elm$core$Basics$composeR,
	$elm$core$List$map($author$project$Settings$address_item_to_string),
	$elm$core$String$join('.'));
var $author$project$QuestionEditor$blank_variable = {automatically_created: false, computed: $author$project$Settings$empty, id: 0, locked: false, references: _List_Nil, settings: $author$project$Settings$empty, template: 'anything', value: $elm$core$Maybe$Nothing};
var $author$project$QuestionEditor$close_modal = _Platform_outgoingPort('close_modal', $elm$json$Json$Encode$string);
var $author$project$Settings$decode_address = $elm$json$Json$Decode$list(
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$map, $author$project$Settings$Field, $elm$json$Json$Decode$string),
				A2($elm$json$Json$Decode$map, $author$project$Settings$Index, $elm$json$Json$Decode$int)
			])));
var $author$project$QuestionEditor$DefinitionError = {$: 'DefinitionError'};
var $author$project$QuestionEditor$NameError = {$: 'NameError'};
var $author$project$QuestionEditor$ValueError = {$: 'ValueError'};
var $author$project$QuestionEditor$variable_error_aspects = $elm$core$Dict$fromList(
	_List_fromArray(
		[
			_Utils_Tuple2('name', $author$project$QuestionEditor$NameError),
			_Utils_Tuple2('definition', $author$project$QuestionEditor$DefinitionError),
			_Utils_Tuple2('value', $author$project$QuestionEditor$ValueError)
		]));
var $author$project$QuestionEditor$decode_variable_error = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'message', $elm$json$Json$Decode$string),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2(
			$elm$json$Json$Decode$andThen,
			function (aspect_str) {
				var _v0 = A2($elm$core$Dict$get, aspect_str, $author$project$QuestionEditor$variable_error_aspects);
				if (_v0.$ === 'Just') {
					var aspect = _v0.a;
					return $elm$json$Json$Decode$succeed(aspect);
				} else {
					return $elm$json$Json$Decode$fail('unrecognised error type ' + aspect_str);
				}
			},
			A2($elm$json$Json$Decode$field, 'aspect', $elm$json$Json$Decode$string)),
		$elm$json$Json$Decode$succeed($elm$core$Tuple$pair)));
var $author$project$QuestionEditor$VariableReferencesResult = F2(
	function (references, undefined_variables) {
		return {references: references, undefined_variables: undefined_variables};
	});
var $author$project$QuestionEditor$decode_variable_references_result = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2(
		$elm$json$Json$Decode$field,
		'undefined_names',
		$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2(
			$elm$json$Json$Decode$field,
			'references',
			$elm$json$Json$Decode$dict(
				$elm$json$Json$Decode$list($elm$json$Json$Decode$value))),
		$elm$json$Json$Decode$succeed($author$project$QuestionEditor$VariableReferencesResult)));
var $elm_community$list_extra$List$Extra$removeAt = F2(
	function (index, l) {
		if (index < 0) {
			return l;
		} else {
			var _v0 = A2($elm$core$List$drop, index, l);
			if (!_v0.b) {
				return l;
			} else {
				var rest = _v0.b;
				return _Utils_ap(
					A2($elm$core$List$take, index, l),
					rest);
			}
		}
	});
var $author$project$QuestionEditor$delete_part = F3(
	function (kind, i, c) {
		var existing = A2($author$project$QuestionEditor$part_getter, kind, c);
		return A3(
			$author$project$QuestionEditor$set_parts,
			kind,
			A2($elm_community$list_extra$List$Extra$removeAt, i, existing),
			c);
	});
var $author$project$QuestionEditor$delete_part_at = F2(
	function (path, pc) {
		var _v0 = $elm$core$List$reverse(path);
		if (!_v0.b) {
			return pc;
		} else {
			var _v1 = _v0.a;
			var kind = _v1.a;
			var i = _v1.b;
			var rest = _v0.b;
			return A3(
				$author$project$QuestionEditor$update_part_container,
				$elm$core$List$reverse(rest),
				A2($author$project$QuestionEditor$delete_part, kind, i),
				pc);
		}
	});
var $author$project$QuestionEditor$delete_variable_at = function (_v0) {
	var gi = _v0.a;
	var vi = _v0.b;
	return A2(
		$elm_community$list_extra$List$Extra$updateAt,
		gi,
		function (g) {
			return _Utils_update(
				g,
				{
					variables: A2($elm_community$list_extra$List$Extra$removeAt, vi, g.variables)
				});
		});
};
var $author$project$Tabber$unwrap_tabber = function (t) {
	var def = t.a;
	return def;
};
var $author$project$Tabber$tabber_name = A2(
	$elm$core$Basics$composeR,
	$author$project$Tabber$unwrap_tabber,
	function ($) {
		return $.name;
	});
var $author$project$Tabber$tabber_tabs = A2(
	$elm$core$Basics$composeR,
	$author$project$Tabber$unwrap_tabber,
	function ($) {
		return $.tabs;
	});
var $author$project$Tabber$all_fields_in_tabber = function (tabber) {
	var visit_tab = function (tab) {
		var subtabbers = A2(
			$elm$core$List$map,
			function (_v0) {
				var path = _v0.a;
				var field = _v0.b;
				return _Utils_Tuple2(
					A2(
						$elm$core$List$cons,
						_Utils_Tuple2(tabber, tab),
						path),
					field);
			},
			A2($elm$core$List$concatMap, $author$project$Tabber$all_fields_in_tabber, tab.tabbers));
		var fields = A2(
			$elm$core$List$map,
			$elm$core$Tuple$pair(
				_List_fromArray(
					[
						_Utils_Tuple2(tabber, tab)
					])),
			tab.view.fields);
		return _Utils_ap(subtabbers, fields);
	};
	var tabs = $author$project$Tabber$tabber_tabs(tabber);
	var name = $author$project$Tabber$tabber_name(tabber);
	return A2($elm$core$List$concatMap, visit_tab, tabs);
};
var $author$project$Property$path_to_field = function (field) {
	return $author$project$Settings$address_to_string(
		_Utils_ap(field.options.settings_prefix, field.options.settings.at));
};
var $author$project$Tabber$fields_dict = A2(
	$elm$core$Basics$composeR,
	$author$project$Tabber$all_fields_in_tabber,
	A2(
		$elm$core$Basics$composeR,
		$elm$core$List$map(
			function (_v0) {
				var tabs = _v0.a;
				var field = _v0.b;
				return _Utils_Tuple2(
					$author$project$Property$path_to_field(field),
					_Utils_Tuple2(tabs, field));
			}),
		$elm$core$Dict$fromList));
var $author$project$QuestionEditor$function_tab_id = function (i) {
	return 'function-' + $author$project$Util$fi(i);
};
var $author$project$QuestionEditor$go_to_reference = function (_v0) {
	var tabs = _v0.a;
	var field = _v0.b;
	return A2(
		$elm$core$List$map,
		function (_v1) {
			var tabber = _v1.a;
			var tab = _v1.b;
			return _Utils_Tuple2(
				$author$project$Tabber$tabber_name(tabber),
				tab.id);
		},
		tabs);
};
var $author$project$QuestionEditor$AddFunction = {$: 'AddFunction'};
var $author$project$QuestionEditor$AddMarkingAlgorithmNote = {$: 'AddMarkingAlgorithmNote'};
var $author$project$QuestionEditor$AddPart = F3(
	function (a, b, c) {
		return {$: 'AddPart', a: a, b: b, c: c};
	});
var $author$project$QuestionEditor$AddVariable = function (a) {
	return {$: 'AddVariable', a: a};
};
var $author$project$QuestionEditor$AddVariableGroup = {$: 'AddVariableGroup'};
var $author$project$QuestionEditor$AllPartsMode = {$: 'AllPartsMode'};
var $author$project$QuestionEditor$Answered = function (a) {
	return {$: 'Answered', a: a};
};
var $author$project$QuestionEditor$BuiltinConstant = F4(
	function (name, tex, value, enabled) {
		return {enabled: enabled, name: name, tex: tex, value: value};
	});
var $author$project$QuestionEditor$ChangeMarkingAlgorithmNote = F2(
	function (a, b) {
		return {$: 'ChangeMarkingAlgorithmNote', a: a, b: b};
	});
var $author$project$QuestionEditor$ChangeVariableSetting = function (a) {
	return {$: 'ChangeVariableSetting', a: a};
};
var $author$project$QuestionEditor$ChangeVariableTemplateSetting = function (a) {
	return {$: 'ChangeVariableTemplateSetting', a: a};
};
var $author$project$QuestionEditor$CustomisableFinalSetting = {$: 'CustomisableFinalSetting'};
var $author$project$QuestionEditor$DeleteMarkingAlgorithmNote = function (a) {
	return {$: 'DeleteMarkingAlgorithmNote', a: a};
};
var $author$project$QuestionEditor$DeletePart = function (a) {
	return {$: 'DeletePart', a: a};
};
var $author$project$QuestionEditor$DeleteVariable = function (a) {
	return {$: 'DeleteVariable', a: a};
};
var $author$project$Reorder$DropItem = function (a) {
	return {$: 'DropItem', a: a};
};
var $author$project$QuestionEditor$ExploreMode = {$: 'ExploreMode'};
var $author$project$QuestionEditor$FeedbackMessage = F6(
	function (credit_change, credit, message, op, reason, scope) {
		return {credit: credit, credit_change: credit_change, message: message, op: op, reason: reason, scope: scope};
	});
var $author$project$QuestionEditor$GenerateQuestion = {$: 'GenerateQuestion'};
var $author$project$Tabber$HtmlLabel = function (a) {
	return {$: 'HtmlLabel', a: a};
};
var $author$project$QuestionEditor$LockVariable = F2(
	function (a, b) {
		return {$: 'LockVariable', a: a, b: b};
	});
var $author$project$QuestionEditor$MarkingFeedback = F2(
	function (credit, messages) {
		return {credit: credit, messages: messages};
	});
var $author$project$QuestionEditor$NoOp = {$: 'NoOp'};
var $author$project$QuestionEditor$PrettyPrintJSON = {$: 'PrettyPrintJSON'};
var $author$project$QuestionEditor$SetExtensionSearch = function (a) {
	return {$: 'SetExtensionSearch', a: a};
};
var $author$project$Tabber$SetTab = F2(
	function (a, b) {
		return {$: 'SetTab', a: a, b: b};
	});
var $author$project$QuestionEditor$SetVariableGroupName = F2(
	function (a, b) {
		return {$: 'SetVariableGroupName', a: a, b: b};
	});
var $author$project$QuestionEditor$ShowVariable = function (a) {
	return {$: 'ShowVariable', a: a};
};
var $author$project$Tabber$SimpleLabel = function (a) {
	return {$: 'SimpleLabel', a: a};
};
var $author$project$QuestionEditor$StartAddingPart = F2(
	function (a, b) {
		return {$: 'StartAddingPart', a: a, b: b};
	});
var $author$project$QuestionEditor$SubmitAnswer = {$: 'SubmitAnswer'};
var $author$project$Tabber$Tabber = function (a) {
	return {$: 'Tabber', a: a};
};
var $author$project$QuestionEditor$UpdateMarkingAlgorithm = function (a) {
	return {$: 'UpdateMarkingAlgorithm', a: a};
};
var $elm$html$Html$article = _VirtualDom_node('article');
var $author$project$QuestionEditor$property_field = F2(
	function (o, v) {
		return {options: o, view: v};
	});
var $author$project$Settings$set = F4(
	function (msg, at_, encoder, a) {
		return msg(
			_Utils_Tuple2(
				encoder(a),
				at_));
	});
var $author$project$Settings$setters = F2(
	function (settings, msg) {
		var sset = A2($author$project$Settings$set, msg, settings.at);
		return {
			bool: sset($elm$json$Json$Encode$bool),
			string: sset($elm$json$Json$Encode$string),
			value: sset($elm$core$Basics$identity)
		};
	});
var $author$project$QuestionEditor$boolean_property = F2(
	function (ui, o) {
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			ui.boolean_input(
				{
					checked: $author$project$Settings$getters.bool(o.settings),
					id: o.id,
					onCheck: A2($author$project$Settings$setters, o.settings, o.setter).bool
				}));
	});
var $author$project$QuestionEditor$bottom_index = A2($elm$core$Basics$composeR, $elm$core$List$reverse, $elm$core$List$head);
var $elm$html$Html$caption = _VirtualDom_node('caption');
var $author$project$QuestionEditor$child_part_label = function (kind) {
	switch (kind.$) {
		case 'TopPart':
			return 'part';
		case 'Gap':
			return 'gap';
		case 'Step':
			return 'step';
		default:
			return 'alternative';
	}
};
var $elm$html$Html$Attributes$classList = function (classes) {
	return $elm$html$Html$Attributes$class(
		A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$map,
				$elm$core$Tuple$first,
				A2($elm$core$List$filter, $elm$core$Tuple$second, classes))));
};
var $elm$virtual_dom$VirtualDom$node = function (tag) {
	return _VirtualDom_node(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$node = $elm$virtual_dom$VirtualDom$node;
var $elm$html$Html$Events$alwaysStop = function (x) {
	return _Utils_Tuple2(x, true);
};
var $elm$virtual_dom$VirtualDom$MayStopPropagation = function (a) {
	return {$: 'MayStopPropagation', a: a};
};
var $elm$html$Html$Events$stopPropagationOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayStopPropagation(decoder));
	});
var $elm$html$Html$Events$targetValue = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'value']),
	$elm$json$Json$Decode$string);
var $elm$html$Html$Events$onInput = function (tagger) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'input',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysStop,
			A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetValue)));
};
var $elm$html$Html$Attributes$value = $elm$html$Html$Attributes$stringProperty('value');
var $author$project$QuestionEditor$code_property = F2(
	function (_v0, o) {
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			_List_fromArray(
				[
					A3(
					$elm$html$Html$node,
					'code-editor',
					_List_fromArray(
						[
							$elm$html$Html$Attributes$value(
							$author$project$Settings$getters.string(o.settings)),
							$elm$html$Html$Events$onInput(
							A2($author$project$Settings$setters, o.settings, o.setter).string),
							$elm$html$Html$Attributes$id(o.id)
						]),
					_List_Nil)
				]));
	});
var $elm$html$Html$col = _VirtualDom_node('col');
var $elm$html$Html$colgroup = _VirtualDom_node('colgroup');
var $author$project$QuestionEditor$content_property = F2(
	function (_v0, o) {
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			_List_fromArray(
				[
					A3(
					$elm$html$Html$node,
					'tinymce-editor',
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$attribute, 'config', 'tinymceConfig'),
							A2($elm$html$Html$Attributes$attribute, 'setup', 'setupTinyMCE'),
							A2(
							$elm$html$Html$Events$on,
							'input',
							A2(
								$elm$json$Json$Decode$map,
								A2($author$project$Settings$setters, o.settings, o.setter).string,
								A2($elm$json$Json$Decode$field, 'detail', $elm$json$Json$Decode$string))),
							$elm$html$Html$Attributes$id(o.id),
							$elm$html$Html$Attributes$value(
							$author$project$Settings$getters.string(o.settings))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Settings$getters.string(o.settings))
						]))
				]));
	});
var $elm$html$Html$Attributes$for = $elm$html$Html$Attributes$stringProperty('htmlFor');
var $elm$html$Html$label = _VirtualDom_node('label');
var $elm$html$Html$li = _VirtualDom_node('li');
var $elm$html$Html$Attributes$name = $elm$html$Html$Attributes$stringProperty('name');
var $elm$core$Set$remove = F2(
	function (key, _v0) {
		var dict = _v0.a;
		return $elm$core$Set$Set_elm_builtin(
			A2($elm$core$Dict$remove, key, dict));
	});
var $elm$html$Html$ul = _VirtualDom_node('ul');
var $author$project$QuestionEditor$custom_multi_select_property = F6(
	function (value_toString, decode_value, encode_value, choices, ui, o) {
		var chosen = A3(
			$author$project$Settings$get,
			A2(
				$elm$json$Json$Decode$map,
				$elm$core$Set$fromList,
				$elm$json$Json$Decode$list(decode_value)),
			$elm$core$Set$empty,
			o.settings);
		var check = F2(
			function (choice, checked) {
				var nchosen = A2(
					checked ? $elm$core$Set$insert : $elm$core$Set$remove,
					choice.value,
					chosen);
				return A2($author$project$Settings$setters, o.settings, o.setter).value(
					A2(
						$elm$json$Json$Encode$list,
						encode_value,
						$elm$core$Set$toList(nchosen)));
			});
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$ul,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('list-unstyled multi-select')
						]),
					A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, choice) {
								var id = o.id + ('-choice-' + $author$project$Util$fi(i));
								return A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$input,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$type_('checkbox'),
													$elm$html$Html$Attributes$name(
													value_toString(choice.value)),
													$elm$html$Html$Attributes$checked(
													A2($elm$core$Set$member, choice.value, chosen)),
													$elm$html$Html$Events$onCheck(
													check(choice)),
													$elm$html$Html$Attributes$id(id)
												]),
											_List_Nil),
											$elm$html$Html$text(' '),
											A2(
											$elm$html$Html$label,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$for(id)
												]),
											_List_fromArray(
												[
													$elm$html$Html$text(choice.label)
												])),
											$elm$html$Html$text(' '),
											ui.inline_help_block(
											_List_fromArray(
												[
													$elm$html$Html$text(choice.description)
												]))
										]));
							}),
						choices))
				]));
	});
var $elm$html$Html$option = _VirtualDom_node('option');
var $elm$html$Html$select = _VirtualDom_node('select');
var $elm$html$Html$Attributes$selected = $elm$html$Html$Attributes$boolProperty('selected');
var $author$project$QuestionEditor$custom_select_property = F4(
	function (attrs, options, _v0, o) {
		var current_value = $author$project$Settings$getters.string(o.settings);
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$select,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Events$onInput(
								A2($author$project$Settings$setters, o.settings, o.setter).string),
								$elm$html$Html$Attributes$id(o.id)
							]),
						attrs),
					A2(
						$elm$core$List$map,
						function (_v1) {
							var value = _v1.a;
							var label = _v1.b;
							return A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value(value),
										$elm$html$Html$Attributes$selected(
										_Utils_eq(value, current_value))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(label)
									]));
						},
						options))
				]));
	});
var $author$project$QuestionEditor$custom_text_property = F3(
	function (attrs, _v0, o) {
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Attributes$value(
								$author$project$Settings$getters.string(o.settings)),
								$elm$html$Html$Events$onInput(
								A2($author$project$Settings$setters, o.settings, o.setter).string),
								$elm$html$Html$Attributes$id(o.id),
								$elm$html$Html$Attributes$class('monospace')
							]),
						attrs),
					_List_Nil)
				]));
	});
var $elm$html$Html$dd = _VirtualDom_node('dd');
var $author$project$QuestionEditor$dependencies_of = A2(
	$elm$core$Basics$composeR,
	function ($) {
		return $.computed;
	},
	A2(
		$elm$core$Basics$composeR,
		$author$project$Settings$atField('dependencies'),
		A2(
			$author$project$Settings$get,
			$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
			_List_Nil)));
var $elm$core$Dict$diff = F2(
	function (t1, t2) {
		return A3(
			$elm$core$Dict$foldl,
			F3(
				function (k, v, t) {
					return A2($elm$core$Dict$remove, k, t);
				}),
			t1,
			t2);
	});
var $elm$core$Set$diff = F2(
	function (_v0, _v1) {
		var dict1 = _v0.a;
		var dict2 = _v1.a;
		return $elm$core$Set$Set_elm_builtin(
			A2($elm$core$Dict$diff, dict1, dict2));
	});
var $elm$html$Html$Attributes$disabled = $elm$html$Html$Attributes$boolProperty('disabled');
var $elm$html$Html$dl = _VirtualDom_node('dl');
var $author$project$Reorder$drag_classes = F2(
	function (_v0, target) {
		var state = _v0.a;
		var config = _v0.b;
		var groups = _v0.c;
		return _List_fromArray(
			[
				_Utils_Tuple2(
				'dragover',
				_Utils_eq(
					A2($elm$core$Maybe$map, $elm$core$Tuple$first, state.dragging_over),
					$elm$core$Maybe$Just(target))),
				_Utils_Tuple2(
				'dropping-before',
				_Utils_eq(
					state.dragging_over,
					$elm$core$Maybe$Just(
						_Utils_Tuple2(target, $author$project$Reorder$Before)))),
				_Utils_Tuple2(
				'dropping-after',
				_Utils_eq(
					state.dragging_over,
					$elm$core$Maybe$Just(
						_Utils_Tuple2(target, $author$project$Reorder$After)))),
				_Utils_Tuple2('drop-target', true)
			]);
	});
var $author$project$Reorder$DragEnd = function (a) {
	return {$: 'DragEnd', a: a};
};
var $author$project$Reorder$DragStart = function (a) {
	return {$: 'DragStart', a: a};
};
var $author$project$Reorder$KeyMove = F2(
	function (a, b) {
		return {$: 'KeyMove', a: a, b: b};
	});
var $author$project$Reorder$First = {$: 'First'};
var $author$project$Reorder$Last = {$: 'Last'};
var $author$project$Reorder$Next = {$: 'Next'};
var $author$project$Reorder$Previous = {$: 'Previous'};
var $author$project$Ui$KeyPress = F6(
	function (key, shift, ctrl, alt, meta, repeat) {
		return {alt: alt, ctrl: ctrl, key: key, meta: meta, repeat: repeat, shift: shift};
	});
var $author$project$Ui$decode_keypress = A2(
	$elm_community$json_extra$Json$Decode$Extra$andMap,
	A2($elm$json$Json$Decode$field, 'repeat', $elm$json$Json$Decode$bool),
	A2(
		$elm_community$json_extra$Json$Decode$Extra$andMap,
		A2($elm$json$Json$Decode$field, 'metaKey', $elm$json$Json$Decode$bool),
		A2(
			$elm_community$json_extra$Json$Decode$Extra$andMap,
			A2($elm$json$Json$Decode$field, 'altKey', $elm$json$Json$Decode$bool),
			A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2($elm$json$Json$Decode$field, 'shiftKey', $elm$json$Json$Decode$bool),
					A2(
						$elm_community$json_extra$Json$Decode$Extra$andMap,
						A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
						$elm$json$Json$Decode$succeed($author$project$Ui$KeyPress)))))));
var $author$project$Reorder$handle_keypress = A2(
	$elm$json$Json$Decode$andThen,
	function (press) {
		var direction_map = $elm$core$Dict$fromList(
			_List_fromArray(
				[
					_Utils_Tuple2('ArrowUp', $author$project$Reorder$Previous),
					_Utils_Tuple2('ArrowLeft', $author$project$Reorder$Previous),
					_Utils_Tuple2('ArrowRight', $author$project$Reorder$Next),
					_Utils_Tuple2('ArrowDown', $author$project$Reorder$Next),
					_Utils_Tuple2('Home', $author$project$Reorder$First),
					_Utils_Tuple2('End', $author$project$Reorder$Last)
				]));
		return A2(
			$elm$core$Maybe$withDefault,
			$elm$json$Json$Decode$fail('unhandled key'),
			A2(
				$elm$core$Maybe$map,
				$elm$json$Json$Decode$succeed,
				A2($elm$core$Dict$get, press.key, direction_map)));
	},
	A2(
		$elm$json$Json$Decode$andThen,
		function (press) {
			return press.shift ? $elm$json$Json$Decode$succeed(press) : $elm$json$Json$Decode$fail('no');
		},
		$author$project$Ui$decode_keypress));
var $elm$virtual_dom$VirtualDom$MayPreventDefault = function (a) {
	return {$: 'MayPreventDefault', a: a};
};
var $elm$html$Html$Events$preventDefaultOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayPreventDefault(decoder));
	});
var $author$project$Reorder$draggable_attributes = function (target) {
	if (target.$ === 'DropItem') {
		var _v1 = target.a;
		var gi = _v1.a;
		var i = _v1.b;
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$Events$on,
				'dragstart',
				$elm$json$Json$Decode$succeed(
					$author$project$Reorder$DragStart(i))),
				A2(
				$elm$html$Html$Events$on,
				'dragend',
				$elm$json$Json$Decode$succeed(
					$author$project$Reorder$DragEnd(i))),
				A2(
				$elm$html$Html$Events$preventDefaultOn,
				'keydown',
				A2(
					$elm$json$Json$Decode$map,
					function (m) {
						return _Utils_Tuple2(
							A2($author$project$Reorder$KeyMove, i, m),
							true);
					},
					$author$project$Reorder$handle_keypress)),
				A2($elm$html$Html$Attributes$attribute, 'draggable', 'true')
			]);
	} else {
		return _List_Nil;
	}
};
var $author$project$Util$dropRight = function (n) {
	return A2(
		$elm$core$Basics$composeR,
		$elm$core$List$reverse,
		A2(
			$elm$core$Basics$composeR,
			$elm$core$List$drop(n),
			$elm$core$List$reverse));
};
var $elm_community$list_extra$List$Extra$dropWhile = F2(
	function (predicate, list) {
		dropWhile:
		while (true) {
			if (!list.b) {
				return _List_Nil;
			} else {
				var x = list.a;
				var xs = list.b;
				if (predicate(x)) {
					var $temp$predicate = predicate,
						$temp$list = xs;
					predicate = $temp$predicate;
					list = $temp$list;
					continue dropWhile;
				} else {
					return list;
				}
			}
		}
	});
var $author$project$Reorder$DragLeave = function (a) {
	return {$: 'DragLeave', a: a};
};
var $author$project$Reorder$DragOver = F2(
	function (a, b) {
		return {$: 'DragOver', a: a, b: b};
	});
var $author$project$Reorder$Drop = {$: 'Drop'};
var $elm$virtual_dom$VirtualDom$Custom = function (a) {
	return {$: 'Custom', a: a};
};
var $elm$html$Html$Events$custom = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Custom(decoder));
	});
var $author$project$Reorder$final_msg = function (message) {
	return {message: message, preventDefault: true, stopPropagation: true};
};
var $author$project$Reorder$onWithY = F2(
	function (name, msg) {
		return A2(
			$elm$html$Html$Events$custom,
			name,
			A2(
				$elm$json$Json$Decode$map,
				A2($elm$core$Basics$composeR, msg, $author$project$Reorder$final_msg),
				A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float)));
	});
var $author$project$Reorder$drop_attributes = function (target) {
	return _List_fromArray(
		[
			A2(
			$author$project$Reorder$onWithY,
			'dragenter',
			$author$project$Reorder$DragOver(target)),
			A2(
			$author$project$Reorder$onWithY,
			'dragover',
			$author$project$Reorder$DragOver(target)),
			A2(
			$elm$html$Html$Events$custom,
			'dragleave',
			$elm$json$Json$Decode$succeed(
				{
					message: $author$project$Reorder$DragLeave(target),
					preventDefault: true,
					stopPropagation: true
				})),
			A2(
			$elm$html$Html$Events$custom,
			'drop',
			$elm$json$Json$Decode$succeed(
				$author$project$Reorder$final_msg($author$project$Reorder$Drop)))
		]);
};
var $elm$html$Html$dt = _VirtualDom_node('dt');
var $elm$html$Html$em = _VirtualDom_node('em');
var $author$project$QuestionEditor$empty_part_container = $author$project$QuestionEditor$PartContainer(
	{alternatives: _List_Nil, gaps: _List_Nil, parts: _List_Nil, steps: _List_Nil});
var $author$project$Util$ff = $elm$core$String$fromFloat;
var $author$project$QuestionEditor$GoToVariableReference = function (a) {
	return {$: 'GoToVariableReference', a: a};
};
var $elm$core$List$intersperse = F2(
	function (sep, xs) {
		if (!xs.b) {
			return _List_Nil;
		} else {
			var hd = xs.a;
			var tl = xs.b;
			var step = F2(
				function (x, rest) {
					return A2(
						$elm$core$List$cons,
						sep,
						A2($elm$core$List$cons, x, rest));
				});
			var spersed = A3($elm$core$List$foldr, step, _List_Nil, tl);
			return A2($elm$core$List$cons, hd, spersed);
		}
	});
var $elm_community$list_extra$List$Extra$intercalate = function (xs) {
	return A2(
		$elm$core$Basics$composeL,
		$elm$core$List$concat,
		$elm$core$List$intersperse(xs));
};
var $author$project$QuestionEditor$field_breadcrumbs = F2(
	function (ui, _v0) {
		var tabs = _v0.a;
		var field = _v0.b;
		var show_label = function (tab) {
			var _v2 = tab.label;
			if (_v2.$ === 'SimpleLabel') {
				var t = _v2.a;
				return t;
			} else {
				var r = _v2.a;
				return r.plain_text;
			}
		};
		var tab_bits = A2(
			$elm$core$List$map,
			function (_v1) {
				var tabber = _v1.a;
				var tab = _v1.b;
				return _List_fromArray(
					[
						A2(
						$elm$core$Maybe$withDefault,
						$elm$html$Html$text(''),
						A2($elm$core$Maybe$map, ui.icon, tab.icon)),
						$elm$html$Html$text(
						show_label(tab))
					]);
			},
			tabs);
		var field_bit = _List_fromArray(
			[
				$elm$html$Html$text(field.options.label)
			]);
		return A2(
			$elm_community$list_extra$List$Extra$intercalate,
			_List_fromArray(
				[
					$elm$html$Html$text(' → ')
				]),
			_Utils_ap(
				tab_bits,
				_List_fromArray(
					[field_bit])));
	});
var $elm$html$Html$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $author$project$QuestionEditor$field_link = F2(
	function (ui, field_ref) {
		var _v0 = field_ref;
		var field = _v0.b;
		return A2(
			$elm$html$Html$a,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$href('#' + field.options.id),
					$elm$html$Html$Events$onClick(
					$author$project$QuestionEditor$UpdateQuestion(
						$author$project$QuestionEditor$GoToVariableReference(field_ref))),
					$elm$html$Html$Attributes$class('btn info')
				]),
			A2($author$project$QuestionEditor$field_breadcrumbs, ui, field_ref));
	});
var $elm$html$Html$fieldset = _VirtualDom_node('fieldset');
var $elm$core$List$all = F2(
	function (isOkay, list) {
		return !A2(
			$elm$core$List$any,
			A2($elm$core$Basics$composeL, $elm$core$Basics$not, isOkay),
			list);
	});
var $author$project$FilterList$filter = F3(
	function (strings_of, items, query) {
		var clean = $elm$core$String$toLower;
		var query_bits = A2(
			$elm$core$String$split,
			' ',
			clean(query));
		var matches = function (a) {
			var strings = A2(
				$elm$core$List$map,
				clean,
				strings_of(a));
			return A2(
				$elm$core$List$all,
				function (qq) {
					return A2(
						$elm$core$List$any,
						$elm$core$String$contains(qq),
						strings);
				},
				query_bits);
		};
		return A2($elm$core$List$filter, matches, items);
	});
var $elm_community$list_extra$List$Extra$find = F2(
	function (predicate, list) {
		find:
		while (true) {
			if (!list.b) {
				return $elm$core$Maybe$Nothing;
			} else {
				var first = list.a;
				var rest = list.b;
				if (predicate(first)) {
					return $elm$core$Maybe$Just(first);
				} else {
					var $temp$predicate = predicate,
						$temp$list = rest;
					predicate = $temp$predicate;
					list = $temp$list;
					continue find;
				}
			}
		}
	});
var $elm$html$Html$form = _VirtualDom_node('form');
var $elm$core$Basics$ge = _Utils_ge;
var $author$project$FilterList$get_query = $elm$core$Basics$identity;
var $elm$html$Html$legend = _VirtualDom_node('legend');
var $author$project$QuestionEditor$grouped_fields = F2(
	function (options, fields) {
		return {
			options: options,
			view: _List_fromArray(
				[
					A2(
					$elm$html$Html$fieldset,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id(options.id)
						]),
					$elm$core$List$concat(
						_List_fromArray(
							[
								_List_fromArray(
								[
									A2(
									$elm$html$Html$legend,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(options.label)
										]))
								]),
								A2(
								$elm$core$List$concatMap,
								function ($) {
									return $.view;
								},
								fields)
							])))
				])
		};
	});
var $elm$html$Html$h2 = _VirtualDom_node('h2');
var $elm$html$Html$h3 = _VirtualDom_node('h3');
var $elm$html$Html$h4 = _VirtualDom_node('h4');
var $elm$html$Html$header = _VirtualDom_node('header');
var $elm$html$Html$hr = _VirtualDom_node('hr');
var $author$project$Settings$index = $author$project$Settings$Index;
var $author$project$Settings$IndexWhere = F2(
	function (a, b) {
		return {$: 'IndexWhere', a: a, b: b};
	});
var $author$project$Settings$indexWhere = $author$project$Settings$IndexWhere;
var $author$project$Settings$indexWhereName = function (name) {
	return A2(
		$author$project$Settings$indexWhere,
		A2(
			$elm$json$Json$Decode$map,
			$elm$core$Basics$eq(name),
			A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string)),
		$elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'name',
					$elm$json$Json$Encode$string(name))
				])));
};
var $author$project$Reorder$index_collection = A2(
	$elm$core$Basics$composeR,
	A2(
		$elm$core$List$foldl,
		F2(
			function (_v0, _v1) {
				var g = _v0.a;
				var a = _v0.b;
				var sn = _v1.a;
				var ol = _v1.b;
				return _Utils_Tuple2(
					sn + $elm$core$List$length(a),
					_Utils_ap(
						ol,
						_List_fromArray(
							[
								_Utils_Tuple2(
								g,
								A2(
									$elm$core$List$indexedMap,
									F2(
										function (i, b) {
											return _Utils_Tuple2(sn + i, b);
										}),
									a))
							])));
			}),
		_Utils_Tuple2(0, _List_Nil)),
	A2(
		$elm$core$Basics$composeR,
		$elm$core$Tuple$second,
		$elm$core$List$indexedMap(
			F2(
				function (gi, _v2) {
					var g = _v2.a;
					var l = _v2.b;
					return _Utils_Tuple2(
						_Utils_Tuple2(gi, g),
						l);
				}))));
var $elm$core$Dict$filter = F2(
	function (isGood, dict) {
		return A3(
			$elm$core$Dict$foldl,
			F3(
				function (k, v, d) {
					return A2(isGood, k, v) ? A3($elm$core$Dict$insert, k, v, d) : d;
				}),
			$elm$core$Dict$empty,
			dict);
	});
var $elm$core$Dict$intersect = F2(
	function (t1, t2) {
		return A2(
			$elm$core$Dict$filter,
			F2(
				function (k, _v0) {
					return A2($elm$core$Dict$member, k, t2);
				}),
			t1);
	});
var $elm$core$Set$intersect = F2(
	function (_v0, _v1) {
		var dict1 = _v0.a;
		var dict2 = _v1.a;
		return $elm$core$Set$Set_elm_builtin(
			A2($elm$core$Dict$intersect, dict1, dict2));
	});
var $elm_community$list_extra$List$Extra$isPrefixOf = F2(
	function (prefix, list) {
		isPrefixOf:
		while (true) {
			var _v0 = _Utils_Tuple2(prefix, list);
			if (!_v0.a.b) {
				return true;
			} else {
				if (!_v0.b.b) {
					var _v1 = _v0.a;
					return false;
				} else {
					var _v2 = _v0.a;
					var p = _v2.a;
					var ps = _v2.b;
					var _v3 = _v0.b;
					var x = _v3.a;
					var xs = _v3.b;
					if (_Utils_eq(p, x)) {
						var $temp$prefix = ps,
							$temp$list = xs;
						prefix = $temp$prefix;
						list = $temp$list;
						continue isPrefixOf;
					} else {
						return false;
					}
				}
			}
		}
	});
var $author$project$Ui$jme_preview = function (o) {
	return A3(
		$elm$html$Html$node,
		'jme-preview',
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$attribute, 'expression', o.expression),
				A2($elm$html$Html$Attributes$attribute, 'notation', o.notation),
				A2($elm$html$Html$Attributes$attribute, 'for', o._for)
			]),
		_List_Nil);
};
var $author$project$QuestionEditor$text_property = $author$project$QuestionEditor$custom_text_property(_List_Nil);
var $author$project$QuestionEditor$jme_property = F3(
	function (eo, ui, o) {
		var text_field = A2($author$project$QuestionEditor$text_property, ui, o);
		var preview = _List_fromArray(
			[
				$author$project$Ui$jme_preview(
				{
					expression: $author$project$Settings$getters.string(o.settings),
					_for: o.id,
					notation: eo.notation
				})
			]);
		return _Utils_update(
			text_field,
			{
				view: _Utils_ap(text_field.view, preview)
			});
	});
var $elm$virtual_dom$VirtualDom$property = F2(
	function (key, value) {
		return A2(
			_VirtualDom_property,
			_VirtualDom_noInnerHtmlOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlJson(value));
	});
var $elm$html$Html$Attributes$property = $elm$virtual_dom$VirtualDom$property;
var $author$project$Ui$jme_value = function (o) {
	return A3(
		$elm$html$Html$node,
		'jme-value',
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$property, 'value', o.value),
				A2(
				$elm$html$Html$Attributes$attribute,
				'abbreviate',
				o.abbreviate ? 'true' : 'false')
			]),
		_List_Nil);
};
var $author$project$QuestionEditor$labelled_field = F3(
	function (ui, o, make_input) {
		var field = A2(make_input, ui, o);
		var nview = _Utils_ap(
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$for(o.id)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(o.label)
						])),
					function () {
					var _v0 = field.view;
					if (_v0.b && (!_v0.b.b)) {
						var a = _v0.a;
						return a;
					} else {
						var lots = _v0;
						return A2($elm$html$Html$div, _List_Nil, lots);
					}
				}()
				]),
			function () {
				var _v1 = o.help;
				if (_v1.$ === 'Just') {
					var subject = _v1.a;
					return _List_fromArray(
						[
							$elm$html$Html$text(' '),
							A2(ui.helplink, o.label, subject)
						]);
				} else {
					return _List_Nil;
				}
			}());
		return _Utils_update(
			field,
			{view: nview});
	});
var $author$project$QuestionEditor$mathjax_span = function (content) {
	return A3(
		$elm$html$Html$node,
		'mathjax-span',
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$attribute, 'text', content)
			]),
		_List_Nil);
};
var $author$project$QuestionEditor$latex_property = F2(
	function (ui, o) {
		var text_field = A2($author$project$QuestionEditor$text_property, ui, o);
		var latex = $author$project$Settings$getters.string(o.settings);
		var preview = _List_fromArray(
			[
				$author$project$QuestionEditor$mathjax_span(
				(latex === '') ? '' : ('\u005C(' + (latex + '\u005C)')))
			]);
		return _Utils_update(
			text_field,
			{
				view: _Utils_ap(text_field.view, preview)
			});
	});
var $elm$virtual_dom$VirtualDom$map = _VirtualDom_map;
var $elm$html$Html$map = $elm$virtual_dom$VirtualDom$map;
var $elm$virtual_dom$VirtualDom$mapAttribute = _VirtualDom_mapAttribute;
var $elm$html$Html$Attributes$map = $elm$virtual_dom$VirtualDom$mapAttribute;
var $author$project$QuestionEditor$map_property_field = F2(
	function (fn, field) {
		return _Utils_update(
			field,
			{
				view: fn(field.view)
			});
	});
var $author$project$QuestionEditor$multi_select_property = A3($author$project$QuestionEditor$custom_multi_select_property, $elm$core$Basics$identity, $elm$json$Json$Decode$string, $elm$json$Json$Encode$string);
var $elm$html$Html$nav = _VirtualDom_node('nav');
var $elm$virtual_dom$VirtualDom$keyedNode = function (tag) {
	return _VirtualDom_keyedNode(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$Keyed$node = $elm$virtual_dom$VirtualDom$keyedNode;
var $author$project$QuestionEditor$numberNotationStyles = _List_fromArray(
	[
		{description: 'No thousands separator; dot for decimal point.', label: 'English (Plain)', value: 'plain'},
		{description: 'Commas separate thousands; dot for decimal point.', label: 'English', value: 'en'},
		{description: 'Spaces separate thousands; dot for decimal point.', label: 'SI (English)', value: 'si-en'},
		{description: 'Spaces separate thousands; comma for decimal point.', label: 'SI (French)', value: 'si-fr'},
		{description: 'Dots separate thousands; comma for decimal point.', label: 'Continental', value: 'eu'},
		{description: 'No thousands separator; comma for decimal point.', label: 'Continental (Plain)', value: 'plain-eu'},
		{description: 'Apostrophes separate thousands; dot for decimal point.', label: 'Swiss', value: 'ch'},
		{description: 'Commas separate groups; rightmost group is 3 digits, other groups 2 digits; dot for decimal point.', label: 'Indian', value: 'in'},
		{description: 'A significand followed by the letter \u0022e\u0022 and an integer exponent.', label: 'Scientific', value: 'scientific'}
	]);
var $elm$html$Html$ol = _VirtualDom_node('ol');
var $elm$html$Html$Events$alwaysPreventDefault = function (msg) {
	return _Utils_Tuple2(msg, true);
};
var $elm$html$Html$Events$onSubmit = function (msg) {
	return A2(
		$elm$html$Html$Events$preventDefaultOn,
		'submit',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysPreventDefault,
			$elm$json$Json$Decode$succeed(msg)));
};
var $author$project$QuestionEditor$ShowPart = function (a) {
	return {$: 'ShowPart', a: a};
};
var $author$project$Util$alphabet = 'abcdefghijklmnopqrstuvwxyz';
var $elm$core$Basics$modBy = _Basics_modBy;
var $author$project$Util$letter_ordinal = function (n) {
	var b = $elm$core$String$length($author$project$Util$alphabet);
	var m = A2($elm$core$Basics$modBy, b, n);
	var c = A3($elm$core$String$slice, m, m + 1, $author$project$Util$alphabet);
	return (!n) ? A2($elm$core$String$left, 1, $author$project$Util$alphabet) : _Utils_ap(
		(_Utils_cmp(n, b) > -1) ? $author$project$Util$letter_ordinal(((n / b) | 0) - 1) : '',
		c);
};
var $author$project$QuestionEditor$part_name = F2(
	function (path, part) {
		var _v0 = $author$project$Settings$getters.string(
			A2($author$project$Settings$atField, 'customName', part.settings));
		if (_v0 === '') {
			var _v1 = $author$project$QuestionEditor$bottom_index(path);
			if (_v1.$ === 'Just') {
				switch (_v1.a.a.$) {
					case 'TopPart':
						var _v2 = _v1.a;
						var _v3 = _v2.a;
						var i = _v2.b;
						return 'Part ' + ($author$project$Util$letter_ordinal(i) + ')');
					case 'Gap':
						var _v4 = _v1.a;
						var _v5 = _v4.a;
						var i = _v4.b;
						return 'Gap ' + ($author$project$Util$fi(i) + '.');
					case 'Step':
						var _v6 = _v1.a;
						var _v7 = _v6.a;
						var i = _v6.b;
						return 'Step ' + $author$project$Util$fi(i);
					default:
						var _v8 = _v1.a;
						var _v9 = _v8.a;
						var i = _v8.b;
						return 'Alternative ' + $author$project$Util$fi(i);
				}
			} else {
				return 'Part';
			}
		} else {
			var name = _v0;
			return name;
		}
	});
var $author$project$QuestionEditor$part_link = F2(
	function (path, part) {
		return A2(
			$elm$html$Html$a,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$href('#'),
					$elm$html$Html$Events$onClick(
					$author$project$QuestionEditor$UpdateQuestion(
						$author$project$QuestionEditor$ShowPart(path))),
					$elm$html$Html$Attributes$class('btn')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(
					A2($author$project$QuestionEditor$part_name, path, part))
				]));
	});
var $author$project$Settings$Key = function (a) {
	return {$: 'Key', a: a};
};
var $author$project$Settings$key = $author$project$Settings$Key;
var $author$project$QuestionEditor$part_path_to_address = function (path) {
	var translate_item = function (cp) {
		switch (cp.$) {
			case 'TopPart':
				return 'parts';
			case 'Gap':
				return 'gaps';
			case 'Step':
				return 'steps';
			default:
				return 'alternatives';
		}
	};
	return A2(
		$elm$core$List$concatMap,
		function (_v0) {
			var cp = _v0.a;
			var i = _v0.b;
			return _List_fromArray(
				[
					$author$project$Settings$key(
					translate_item(cp)),
					$author$project$Settings$index(i)
				]);
		},
		path);
};
var $author$project$QuestionEditor$part_tab_id = function (path) {
	return 'part-' + $author$project$QuestionEditor$part_path_toString(path);
};
var $elm$html$Html$Attributes$max = $elm$html$Html$Attributes$stringProperty('max');
var $elm$html$Html$Attributes$min = $elm$html$Html$Attributes$stringProperty('min');
var $elm$html$Html$output = _VirtualDom_node('output');
var $elm$html$Html$Attributes$step = function (n) {
	return A2($elm$html$Html$Attributes$stringProperty, 'step', n);
};
var $author$project$QuestionEditor$percent_property = F2(
	function (_v0, o) {
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$value(
							$author$project$Settings$getters.string(o.settings)),
							$elm$html$Html$Events$onInput(
							A2($author$project$Settings$setters, o.settings, o.setter).string),
							$elm$html$Html$Attributes$id(o.id),
							$elm$html$Html$Attributes$type_('range'),
							$elm$html$Html$Attributes$min('0'),
							$elm$html$Html$Attributes$max('100'),
							$elm$html$Html$Attributes$step('5')
						]),
					_List_Nil),
					A2(
					$elm$html$Html$output,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$for(o.id)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Settings$getters.string(o.settings) + '%')
						]))
				]));
	});
var $elm$html$Html$Attributes$placeholder = $elm$html$Html$Attributes$stringProperty('placeholder');
var $elm$html$Html$pre = _VirtualDom_node('pre');
var $author$project$Aria$bool_str = function (v) {
	return v ? 'true' : 'false';
};
var $author$project$Aria$pressed = A2(
	$elm$core$Basics$composeL,
	$elm$html$Html$Attributes$attribute('aria-pressed'),
	$author$project$Aria$bool_str);
var $author$project$Ui$raw_html = function (content) {
	return A3(
		$elm$html$Html$node,
		'raw-html',
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$property, 'html', content)
			]),
		_List_Nil);
};
var $author$project$Ui$raw_html_string = function (content) {
	return A3(
		$elm$html$Html$node,
		'raw-html',
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$attribute, 'html', content)
			]),
		_List_Nil);
};
var $elm$core$Bitwise$and = _Bitwise_and;
var $elm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $elm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$elm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $elm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($elm$core$String$repeatHelp, n, chunk, '');
	});
var $elm$core$String$replace = F3(
	function (before, after, string) {
		return A2(
			$elm$core$String$join,
			after,
			A2($elm$core$String$split, before, string));
	});
var $elm$html$Html$Attributes$scope = $elm$html$Html$Attributes$stringProperty('scope');
var $elm$html$Html$section = _VirtualDom_node('section');
var $author$project$QuestionEditor$select_or_custom_property = F5(
	function (use_custom, options, attrs, _v0, o) {
		var current_value = use_custom ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
			$author$project$Settings$getters.string(o.settings));
		return A2(
			$author$project$QuestionEditor$property_field,
			o,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$select,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Events$onInput(
								A2($author$project$Settings$setters, o.settings, o.setter).string),
								$elm$html$Html$Attributes$id(o.id)
							]),
						attrs),
					A2(
						$elm$core$List$map,
						function (_v1) {
							var value = _v1.a;
							var label = _v1.b;
							return A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value(
										A2($elm$core$Maybe$withDefault, 'custom', value)),
										$elm$html$Html$Attributes$selected(
										_Utils_eq(value, current_value))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(label)
									]));
						},
						options))
				]));
	});
var $author$project$QuestionEditor$select_property = $author$project$QuestionEditor$custom_select_property(_List_Nil);
var $author$project$Settings$setList = F3(
	function (msg, encode, settings) {
		return A3(
			$author$project$Settings$set,
			msg,
			settings.at,
			$elm$json$Json$Encode$list(encode));
	});
var $elm$core$Dict$sizeHelp = F2(
	function (n, dict) {
		sizeHelp:
		while (true) {
			if (dict.$ === 'RBEmpty_elm_builtin') {
				return n;
			} else {
				var left = dict.d;
				var right = dict.e;
				var $temp$n = A2($elm$core$Dict$sizeHelp, n + 1, right),
					$temp$dict = left;
				n = $temp$n;
				dict = $temp$dict;
				continue sizeHelp;
			}
		}
	});
var $elm$core$Dict$size = function (dict) {
	return A2($elm$core$Dict$sizeHelp, 0, dict);
};
var $elm$core$Set$size = function (_v0) {
	var dict = _v0.a;
	return $elm$core$Dict$size(dict);
};
var $elm$html$Html$small = _VirtualDom_node('small');
var $elm$core$List$sortBy = _List_sortBy;
var $elm$core$List$sort = function (xs) {
	return A2($elm$core$List$sortBy, $elm$core$Basics$identity, xs);
};
var $elm_community$list_extra$List$Extra$dropWhileRight = function (p) {
	return A2(
		$elm$core$List$foldr,
		F2(
			function (x, xs) {
				return (p(x) && $elm$core$List$isEmpty(xs)) ? _List_Nil : A2($elm$core$List$cons, x, xs);
			}),
		_List_Nil);
};
var $elm_community$list_extra$List$Extra$setAt = F2(
	function (index, value) {
		return A2(
			$elm_community$list_extra$List$Extra$updateAt,
			index,
			$elm$core$Basics$always(value));
	});
var $author$project$QuestionEditor$string_list_property = F2(
	function (ui, options) {
		var stored_values = A2(
			$elm_community$list_extra$List$Extra$dropWhileRight,
			$elm$core$Basics$eq(''),
			A3(
				$author$project$Settings$get,
				$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
				_List_Nil,
				options.settings));
		var last_thing = A2(
			$elm$core$Maybe$withDefault,
			'',
			$elm$core$List$head(
				$elm$core$List$reverse(stored_values)));
		var values = _Utils_ap(
			stored_values,
			((last_thing === '') && (!_Utils_eq(stored_values, _List_Nil))) ? _List_Nil : _List_fromArray(
				['']));
		return A2(
			$elm$core$List$indexedMap,
			F2(
				function (i, v) {
					return A2(
						$author$project$QuestionEditor$property_field,
						{
							help: $elm$core$Maybe$Nothing,
							id: options.id + ('-value-' + $author$project$Util$fi(i)),
							label: 'Number ' + $author$project$Util$fi(i),
							setter: options.setter,
							settings: options.settings,
							settings_prefix: options.settings_prefix
						},
						_List_fromArray(
							[
								A2(
								$elm$html$Html$input,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value(v),
										$elm$html$Html$Events$onInput(
										function (x) {
											return A2($author$project$Settings$setters, options.settings, options.setter).value(
												A2(
													$elm$json$Json$Encode$list,
													$elm$json$Json$Encode$string,
													A3($elm_community$list_extra$List$Extra$setAt, i, x, values)));
										}),
										$elm$html$Html$Attributes$id(
										options.id + ('-value-' + $author$project$Util$fi(i))),
										$elm$html$Html$Attributes$class('monospace')
									]),
								_List_Nil)
							]));
				}),
			values);
	});
var $author$project$Tabber$First = {$: 'First'};
var $author$project$Tabber$Last = {$: 'Last'};
var $author$project$Tabber$Next = {$: 'Next'};
var $author$project$Tabber$Previous = {$: 'Previous'};
var $author$project$Aria$controls = $elm$html$Html$Attributes$attribute('aria-controls');
var $author$project$Aria$role = $elm$html$Html$Attributes$attribute('role');
var $author$project$Aria$selected = A2(
	$elm$core$Basics$composeL,
	$elm$html$Html$Attributes$attribute('aria-selected'),
	$author$project$Aria$bool_str);
var $author$project$Tabber$tab_id = F2(
	function (tabber, tab) {
		return $author$project$Tabber$tabber_name(tabber) + ('-tab-' + tab.id);
	});
var $author$project$Tabber$tabber_allow_empty = A2(
	$elm$core$Basics$composeR,
	$author$project$Tabber$unwrap_tabber,
	function ($) {
		return $.allow_empty;
	});
var $author$project$Tabber$current_tab = F2(
	function (state, tabber) {
		return ($author$project$Tabber$tabber_allow_empty(tabber) ? $elm$core$Basics$identity : function (mc) {
			if (mc.$ === 'Just') {
				var c = mc.a;
				return $elm$core$Maybe$Just(c);
			} else {
				return $elm$core$List$head(
					$author$project$Tabber$tabber_tabs(tabber));
			}
		})(
			A2(
				$elm$core$Maybe$andThen,
				function (id) {
					return $elm$core$List$head(
						A2(
							$elm$core$List$filter,
							A2(
								$elm$core$Basics$composeR,
								function ($) {
									return $.id;
								},
								$elm$core$Basics$eq(id)),
							$author$project$Tabber$tabber_tabs(tabber)));
				},
				A2(
					$elm$core$Dict$get,
					$author$project$Tabber$tabber_name(tabber),
					state)));
	});
var $author$project$Tabber$tab_is_selected = F3(
	function (tab, tabber, state) {
		var selected_id = A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.id;
			},
			A2($author$project$Tabber$current_tab, state, tabber));
		return _Utils_eq(
			$elm$core$Maybe$Just(tab.id),
			selected_id);
	});
var $elm$html$Html$Attributes$tabindex = function (n) {
	return A2(
		_VirtualDom_attribute,
		'tabIndex',
		$elm$core$String$fromInt(n));
};
var $author$project$Tabber$tabpanel_id = F2(
	function (tabber, tab) {
		return $author$project$Tabber$tabber_name(tabber) + ('-tabpanel-' + tab.id);
	});
var $author$project$Tabber$tab_button = F6(
	function (ui, wrap_msg, state, tabber, tab, index) {
		var nth_tab = function (i) {
			return A2(
				$elm_community$list_extra$List$Extra$getAt,
				i,
				$author$project$Tabber$tabber_tabs(tabber));
		};
		var switch_to_tab = function (direction) {
			var i = function () {
				switch (direction.$) {
					case 'Previous':
						return index - 1;
					case 'Next':
						return index + 1;
					case 'First':
						return 0;
					default:
						return $elm$core$List$length(
							$author$project$Tabber$tabber_tabs(tabber)) - 1;
				}
			}();
			return A2(
				$elm$core$Maybe$withDefault,
				$elm$json$Json$Decode$fail('that tab doesn\u0027t exist'),
				A2(
					$elm$core$Maybe$map,
					$elm$json$Json$Decode$succeed,
					A2(
						$elm$core$Maybe$map,
						function (ntab) {
							return A2(
								$author$project$Tabber$SetTab,
								$author$project$Tabber$tabber_name(tabber),
								ntab.id);
						},
						nth_tab(i))));
		};
		var is_selected = A3($author$project$Tabber$tab_is_selected, tab, tabber, state);
		var handle_keypress = A2(
			$elm$json$Json$Decode$andThen,
			function (press) {
				var direction_map = $elm$core$Dict$fromList(
					_List_fromArray(
						[
							_Utils_Tuple2('ArrowUp', $author$project$Tabber$Previous),
							_Utils_Tuple2('ArrowLeft', $author$project$Tabber$Previous),
							_Utils_Tuple2('ArrowRight', $author$project$Tabber$Next),
							_Utils_Tuple2('ArrowDown', $author$project$Tabber$Next),
							_Utils_Tuple2('Home', $author$project$Tabber$First),
							_Utils_Tuple2('End', $author$project$Tabber$Last)
						]));
				var direction = A2(
					$elm$core$Maybe$withDefault,
					$elm$json$Json$Decode$fail('unhandled key'),
					A2(
						$elm$core$Maybe$map,
						$elm$json$Json$Decode$succeed,
						A2($elm$core$Dict$get, press.key, direction_map)));
				return A2($elm$json$Json$Decode$andThen, switch_to_tab, direction);
			},
			A2(
				$elm$json$Json$Decode$andThen,
				function (press) {
					return press.shift ? $elm$json$Json$Decode$fail('nope') : $elm$json$Json$Decode$succeed(press);
				},
				$author$project$Ui$decode_keypress));
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$type_('button'),
					$elm$html$Html$Attributes$class('btn'),
					$author$project$Aria$role('tab'),
					$elm$html$Html$Attributes$id(
					A2($author$project$Tabber$tab_id, tabber, tab)),
					$elm$html$Html$Attributes$tabindex(
					is_selected ? 0 : (-1)),
					$author$project$Aria$selected(is_selected),
					$author$project$Aria$controls(
					A2($author$project$Tabber$tabpanel_id, tabber, tab)),
					$elm$html$Html$Events$onClick(
					wrap_msg(
						A2(
							$author$project$Tabber$SetTab,
							$author$project$Tabber$tabber_name(tabber),
							tab.id))),
					A2(
					$elm$html$Html$Events$preventDefaultOn,
					'keydown',
					A2(
						$elm$json$Json$Decode$map,
						function (m) {
							return _Utils_Tuple2(
								wrap_msg(m),
								true);
						},
						handle_keypress))
				]),
			function () {
				var _v0 = tab.label;
				if (_v0.$ === 'SimpleLabel') {
					var label = _v0.a;
					return _List_fromArray(
						[
							A2(
							$elm$core$Maybe$withDefault,
							$elm$html$Html$text(''),
							A2($elm$core$Maybe$map, ui.icon, tab.icon)),
							$elm$html$Html$text(label)
						]);
				} else {
					var o = _v0.a;
					return o.button_contents;
				}
			}());
	});
var $author$project$Tabber$tab_link = F3(
	function (tabber, tab, text) {
		return A2(
			$elm$html$Html$a,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$href('#'),
					$elm$html$Html$Events$onClick(
					A2($author$project$Tabber$SetTab, tabber, tab))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(text)
				]));
	});
var $elm$html$Html$table = _VirtualDom_node('table');
var $elm$html$Html$tbody = _VirtualDom_node('tbody');
var $elm$html$Html$td = _VirtualDom_node('td');
var $elm$html$Html$th = _VirtualDom_node('th');
var $elm$html$Html$thead = _VirtualDom_node('thead');
var $author$project$Util$third = function (_v0) {
	var a = _v0.a;
	var b = _v0.b;
	var c = _v0.c;
	return c;
};
var $elm$core$Debug$toString = _Debug_toString;
var $author$project$Ui$toggle_list = F3(
	function (o, ui_, items) {
		return A2(
			$elm$html$Html$ul,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('toggle-list')
				]),
			A2(
				$elm$core$List$map,
				function (item) {
					return A2(
						$elm$html$Html$li,
						_List_Nil,
						$elm$core$List$concat(
							_List_fromArray(
								[
									ui_.boolean_input(
									{
										checked: o.is_checked(item),
										id: o.id_for(item),
										onCheck: o.toggle(item)
									}),
									_List_fromArray(
									[
										$elm$html$Html$text(' '),
										A2(
										$elm$html$Html$label,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$for(
												o.id_for(item))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(
												o.label_for(item))
											])),
										$elm$html$Html$text(' ')
									]),
									o.view_item(item)
								])));
				},
				items));
	});
var $elm$html$Html$tr = _VirtualDom_node('tr');
var $elm$core$String$trim = _String_trim;
var $author$project$QuestionEditor$unlabelled_field = F3(
	function (ui, o, make_input) {
		var field = A3(
			make_input,
			_List_fromArray(
				[
					$author$project$Aria$label(o.label)
				]),
			ui,
			o);
		var nview = _List_fromArray(
			[
				function () {
				var _v0 = field.view;
				if (_v0.b && (!_v0.b.b)) {
					var a = _v0.a;
					return a;
				} else {
					var lots = _v0;
					return A2($elm$html$Html$div, _List_Nil, lots);
				}
			}()
			]);
		return _Utils_update(
			field,
			{view: nview});
	});
var $author$project$QuestionEditor$variable_is_random = function (v) {
	var isRandom = $author$project$Settings$getters.bool(
		A2($author$project$Settings$atField, 'isRandom', v.computed));
	var isDeterministic = $author$project$Settings$getters.bool(
		A2($author$project$Settings$atField, 'isDeterministic', v.computed));
	return (!isDeterministic) && isRandom;
};
var $author$project$QuestionEditor$variable_link = function (name) {
	return A2(
		$elm$html$Html$a,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$href('#'),
				$elm$html$Html$Events$onClick(
				$author$project$QuestionEditor$UpdateQuestion(
					$author$project$QuestionEditor$ShowVariable(
						_List_fromArray(
							[name])))),
				$elm$html$Html$Attributes$class('monospace btn')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(name)
			]));
};
var $author$project$QuestionEditor$variable_manager = function (variable_groups) {
	var update_variables = function (fn) {
		return A2(
			$elm$core$List$indexedMap,
			F2(
				function (gi, group) {
					return _Utils_update(
						group,
						{
							variables: A2(
								$elm$core$List$indexedMap,
								F2(
									function (vi, variable) {
										return fn(
											_Utils_Tuple2(
												_Utils_Tuple2(gi, vi),
												variable));
									}),
								group.variables)
						});
				}),
			variable_groups);
	};
	var at_path = function (_v1) {
		var gi = _v1.a;
		var vi = _v1.b;
		return A2(
			$elm$core$Maybe$andThen,
			A2(
				$elm$core$Basics$composeR,
				function ($) {
					return $.variables;
				},
				$elm_community$list_extra$List$Extra$getAt(vi)),
			A2($elm_community$list_extra$List$Extra$getAt, gi, variable_groups));
	};
	var all_variables = $elm$core$List$concat(
		A2(
			$elm$core$List$indexedMap,
			F2(
				function (gi, group) {
					return A2(
						$elm$core$List$indexedMap,
						F2(
							function (vi, variable) {
								return _Utils_Tuple2(
									_Utils_Tuple2(gi, vi),
									variable);
							}),
						group.variables);
				}),
			variable_groups));
	var dependants_of = function (v) {
		var name = $author$project$QuestionEditor$name_of(v);
		return A2(
			$elm$core$List$filter,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$Tuple$second,
				A2(
					$elm$core$Basics$composeR,
					$author$project$QuestionEditor$dependencies_of,
					$elm$core$List$member(name))),
			all_variables);
	};
	var variable_dict = $elm$core$Dict$fromList(
		A2(
			$elm$core$List$map,
			function (_v0) {
				var p = _v0.a;
				var v = _v0.b;
				return _Utils_Tuple2(
					$author$project$QuestionEditor$name_of(v),
					_Utils_Tuple2(p, v));
			},
			all_variables));
	var get_variable = function (name) {
		return A2($elm$core$Dict$get, name, variable_dict);
	};
	var all_dependencies_of = function (variable) {
		var visit = F2(
			function (vpath, v) {
				var name = $author$project$QuestionEditor$name_of(v);
				var deps = A2(
					$elm$core$List$filterMap,
					get_variable,
					$author$project$QuestionEditor$dependencies_of(v));
				return A2($elm$core$List$member, name, vpath) ? _List_Nil : _Utils_ap(
					deps,
					A2(
						$elm$core$List$concatMap,
						A2(
							$elm$core$Basics$composeR,
							$elm$core$Tuple$second,
							visit(
								A2($elm$core$List$cons, name, vpath))),
						deps));
			});
		return A2(visit, _List_Nil, variable);
	};
	var all_dependants_of = function (variable) {
		var visit = F2(
			function (vpath, v) {
				var name = $author$project$QuestionEditor$name_of(v);
				var deps = dependants_of(v);
				return A2($elm$core$List$member, name, vpath) ? _List_Nil : _Utils_ap(
					deps,
					A2(
						$elm$core$List$concatMap,
						A2(
							$elm$core$Basics$composeR,
							$elm$core$Tuple$second,
							visit(
								A2($elm$core$List$cons, name, vpath))),
						deps));
			});
		return A2(visit, _List_Nil, variable);
	};
	var transitively_locked = function (variable) {
		return A2(
			$elm$core$List$any,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$Tuple$second,
				function ($) {
					return $.locked;
				}),
			all_dependants_of(variable));
	};
	var is_locked = function (variable) {
		return variable.locked || transitively_locked(variable);
	};
	return {all: all_variables, all_dependants_of: all_dependants_of, all_dependencies_of: all_dependencies_of, at_path: at_path, get: get_variable, is_locked: is_locked, transitively_locked: transitively_locked, update: update_variables};
};
var $author$project$QuestionEditor$variable_names = function (v) {
	var name_input = $author$project$QuestionEditor$name_of(v);
	var computed_names = A3(
		$author$project$Settings$get,
		$elm$json$Json$Decode$maybe(
			$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
		$elm$core$Maybe$Nothing,
		A2($author$project$Settings$atField, 'names', v.computed));
	return A2(
		$elm$core$Maybe$withDefault,
		A2(
			$elm$core$List$map,
			$elm$core$String$trim,
			A2($elm$core$String$split, ',', name_input)),
		computed_names);
};
var $author$project$QuestionEditor$variable_path_to_id = function (_v0) {
	var g = _v0.a;
	var v = _v0.b;
	return $author$project$Util$fi(g) + ('-' + $author$project$Util$fi(v));
};
var $elm$core$Result$andThen = F2(
	function (callback, result) {
		if (result.$ === 'Ok') {
			var value = result.a;
			return callback(value);
		} else {
			var msg = result.a;
			return $elm$core$Result$Err(msg);
		}
	});
var $author$project$QuestionEditor$variable_type = A2(
	$elm$core$Basics$composeR,
	function ($) {
		return $.value;
	},
	$elm$core$Maybe$andThen(
		A2(
			$elm$core$Basics$composeR,
			$elm$core$Result$andThen(
				A2(
					$elm$core$Basics$composeR,
					$elm$json$Json$Decode$decodeValue(
						A2($elm$json$Json$Decode$field, 'type', $elm$json$Json$Decode$string)),
					$elm$core$Result$mapError(
						function (_v0) {
							return _List_Nil;
						}))),
			$elm$core$Result$toMaybe)));
var $author$project$Tabber$view_tablist = F5(
	function (ui, wrap_msg, state, tabber, tabber_attrs) {
		return A3(
			$elm$html$Html$Keyed$node,
			'menu',
			_Utils_ap(
				_List_fromArray(
					[
						$author$project$Aria$role('tablist')
					]),
				tabber_attrs),
			A2(
				$elm$core$List$indexedMap,
				F2(
					function (index, tab) {
						var tb = A5($author$project$Tabber$tab_button, ui, wrap_msg, state, tabber, tab);
						var selected = _Utils_eq(
							$elm$core$Maybe$Just(tab.id),
							A2(
								$elm$core$Maybe$map,
								function ($) {
									return $.id;
								},
								A2($author$project$Tabber$current_tab, state, tabber)));
						var extra_contents = function () {
							var _v1 = _Utils_Tuple2(selected, tab.label);
							if (_v1.a && (_v1.b.$ === 'HtmlLabel')) {
								var o = _v1.b.a;
								return o.extra_contents;
							} else {
								return _List_Nil;
							}
						}();
						var extra_attributes = function () {
							var _v0 = tab.label;
							if (_v0.$ === 'HtmlLabel') {
								var o = _v0.a;
								return o.button_attributes;
							} else {
								return _List_Nil;
							}
						}();
						return _Utils_Tuple2(
							tab.id,
							A2(
								$elm$html$Html$li,
								extra_attributes,
								A2(
									$elm$core$List$cons,
									tb(index),
									extra_contents)));
					}),
				$author$project$Tabber$tabber_tabs(tabber)));
	});
var $author$project$Aria$labelledBy = $elm$html$Html$Attributes$attribute('aria-labelledby');
var $author$project$Tabber$view_tabpanel = F3(
	function (ui, state, tabber) {
		var _v0 = A2($author$project$Tabber$current_tab, state, tabber);
		if (_v0.$ === 'Nothing') {
			return $elm$html$Html$text('');
		} else {
			var tab = _v0.a;
			var v = tab.view;
			return A2(
				$elm$html$Html$section,
				_Utils_ap(
					_List_fromArray(
						[
							$author$project$Aria$role('tabpanel'),
							$elm$html$Html$Attributes$id(
							A2($author$project$Tabber$tabpanel_id, tabber, tab)),
							$author$project$Aria$labelledBy(
							A2($author$project$Tabber$tab_id, tabber, tab))
						]),
					v.attributes),
				v.contents(_Utils_Tuple0));
		}
	});
var $author$project$Ui$visibleIf = F2(
	function (prop, content) {
		return prop ? content : _List_Nil;
	});
var $author$project$Property$visibleIf = F2(
	function (visible, field) {
		return _Utils_update(
			field,
			{
				view: A2($author$project$Ui$visibleIf, visible, field.view)
			});
	});
var $author$project$QuestionEditor$main_tabber = function (model) {
	var ui = model.ui;
	var view_tablist = A3($author$project$Tabber$view_tablist, ui, $author$project$QuestionEditor$UpdateTab, model.tab_state);
	var view_tabpanel = A2($author$project$Tabber$view_tabpanel, ui, model.tab_state);
	var rvmodel = $author$project$QuestionEditor$reorder_variables_model(model);
	var question = model.history.current;
	var rulesets_tab = function () {
		var set_rulesets = function (list) {
			return $author$project$QuestionEditor$UpdateQuestion(
				A2(
					$author$project$QuestionEditor$ChangeQuestionSetting,
					$author$project$QuestionEditor$ComputedSetting,
					_Utils_Tuple2(
						A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, list),
						_List_fromArray(
							[
								$author$project$Settings$field('rulesets')
							]))));
		};
		var rulesets = $author$project$Settings$getters.list(
			A2($author$project$Settings$atField, 'rulesets', question.computed));
		var rsettings_prefix = _List_Nil;
		var rcomputed = A3(
			$author$project$Settings$insert,
			'rulesets',
			A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, rulesets),
			question.computed);
		var add_ruleset = set_rulesets(
			_Utils_ap(
				rulesets,
				_List_fromArray(
					[$elm$json$Json$Encode$null])));
		return {
			attributes: _List_Nil,
			contents: function (_v90) {
				return $elm$core$List$concat(
					_List_fromArray(
						[
							_List_fromArray(
							[
								ui.help_block(
								_List_fromArray(
									[
										A2(ui.helplink, 'rulesets', 'rulesets'),
										$elm$html$Html$text('Define rulesets for simplification and display of mathematical expressions.')
									]))
							]),
							A2(
							$author$project$Ui$visibleIf,
							!_Utils_eq(rulesets, _List_Nil),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$table,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$id('rulesets')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$thead,
											_List_Nil,
											_List_fromArray(
												[
													A2(
													$elm$html$Html$tr,
													_List_Nil,
													_List_fromArray(
														[
															A2(
															$elm$html$Html$th,
															_List_Nil,
															_List_fromArray(
																[
																	$elm$html$Html$text('Name')
																])),
															A2(
															$elm$html$Html$th,
															_List_Nil,
															_List_fromArray(
																[
																	$elm$html$Html$text('Definition')
																])),
															A2($elm$html$Html$th, _List_Nil, _List_Nil)
														]))
												])),
											A2(
											$elm$html$Html$tbody,
											_List_Nil,
											A2(
												$elm$core$List$indexedMap,
												F2(
													function (i, ruleset) {
														var rsettings = A2(
															$author$project$Settings$at,
															_List_fromArray(
																[
																	$author$project$Settings$field('rulesets'),
																	$author$project$Settings$index(i)
																]),
															rcomputed);
														var rset = A2(
															$elm$core$Basics$composeR,
															$author$project$QuestionEditor$ChangeQuestionSetting($author$project$QuestionEditor$ComputedSetting),
															$author$project$QuestionEditor$UpdateQuestion);
														var rprefix_id = function (id) {
															return 'ruleset-' + ($author$project$Util$fi(i) + ('-' + id));
														};
														var name_field = A2(
															$author$project$QuestionEditor$text_property,
															ui,
															{
																help: $elm$core$Maybe$Nothing,
																id: rprefix_id('name'),
																label: 'Name',
																setter: rset,
																settings: A2($author$project$Settings$atField, 'name', rsettings),
																settings_prefix: rsettings_prefix
															});
														var definition_field = A2(
															$author$project$QuestionEditor$text_property,
															ui,
															{
																help: $elm$core$Maybe$Nothing,
																id: rprefix_id('definition'),
																label: 'Definition',
																setter: rset,
																settings: A2($author$project$Settings$atField, 'definition', rsettings),
																settings_prefix: rsettings_prefix
															});
														return A2(
															$elm$html$Html$tr,
															_List_Nil,
															_List_fromArray(
																[
																	A2($elm$html$Html$td, _List_Nil, name_field.view),
																	A2($elm$html$Html$td, _List_Nil, definition_field.view),
																	A2(
																	$elm$html$Html$td,
																	_List_Nil,
																	_List_fromArray(
																		[
																			A3(
																			ui.button,
																			'danger xs',
																			_List_fromArray(
																				[
																					$elm$html$Html$Events$onClick(
																					set_rulesets(
																						A2($elm_community$list_extra$List$Extra$removeAt, i, rulesets)))
																				]),
																			_List_fromArray(
																				[
																					ui.icon('remove'),
																					$elm$html$Html$text('Delete this ruleset')
																				]))
																		]))
																]));
													}),
												rulesets))
										]))
								])),
							_List_fromArray(
							[
								A3(
								ui.button,
								'primary',
								_List_fromArray(
									[
										$elm$html$Html$Events$onClick(add_ruleset)
									]),
								_List_fromArray(
									[
										ui.icon('add'),
										$elm$html$Html$text('Add a ruleset')
									]))
							])
						]));
			},
			fields: _List_Nil
		};
	}();
	var top_parts = function () {
		var _v89 = question.parts;
		var parts = _v89.a;
		return A2(
			$elm$core$List$indexedMap,
			F2(
				function (i, p) {
					return _Utils_Tuple2(
						_List_fromArray(
							[
								_Utils_Tuple2($author$project$QuestionEditor$TopPart, i)
							]),
						p);
				}),
			parts.parts);
	}();
	var used_extensions = $elm$core$Set$fromList(
		A3(
			$author$project$Settings$get,
			$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
			_List_Nil,
			A2($author$project$Settings$atField, 'extensions', question.settings)));
	var variables = $author$project$QuestionEditor$variable_manager(question.variable_groups);
	var qset = A2(
		$elm$core$Basics$composeR,
		$author$project$QuestionEditor$ChangeQuestionSetting($author$project$QuestionEditor$FinalSetting),
		$author$project$QuestionEditor$UpdateQuestion);
	var set_functions = A3(
		$author$project$Settings$setList,
		qset,
		$elm$core$Basics$identity,
		A2($author$project$Settings$atField, 'functions', question.settings));
	var qfield = function (k) {
		return A2($author$project$Settings$atField, k, question.settings);
	};
	var question_field = function (o) {
		return A2(
			$author$project$QuestionEditor$labelled_field,
			ui,
			{
				help: o.help,
				id: o.id,
				label: o.label,
				setter: qset,
				settings: qfield(o.id),
				settings_prefix: _List_Nil
			});
	};
	var question_description_field = A2(
		question_field,
		{help: $elm$core$Maybe$Nothing, id: 'description', label: 'Description'},
		$author$project$QuestionEditor$content_property);
	var question_name_field = A2(
		question_field,
		{help: $elm$core$Maybe$Nothing, id: 'name', label: 'Name'},
		$author$project$QuestionEditor$text_property);
	var question_parts_mode_field = A2(
		question_field,
		{help: $elm$core$Maybe$Nothing, id: 'partsMode', label: 'Parts mode'},
		$author$project$QuestionEditor$select_property(
			_List_fromArray(
				[
					_Utils_Tuple2('all', 'Sequential'),
					_Utils_Tuple2('explore', 'Explore')
				])));
	var statement_tab = function () {
		var statement_field = A2(
			question_field,
			{
				help: $elm$core$Maybe$Just('the question statement'),
				id: 'statement',
				label: 'Statement'
			},
			$author$project$QuestionEditor$content_property);
		return {
			attributes: _List_Nil,
			contents: function (_v88) {
				return _List_fromArray(
					[
						A2($elm$html$Html$fieldset, _List_Nil, statement_field.view)
					]);
			},
			fields: _List_fromArray(
				[statement_field])
		};
	}();
	var settings_tab = function () {
		var tags_fields = A2(
			$author$project$QuestionEditor$string_list_property,
			ui,
			{
				help: $elm$core$Maybe$Nothing,
				id: 'tags',
				label: 'Tags',
				setter: qset,
				settings: qfield('tags'),
				settings_prefix: _List_Nil
			});
		var tags = A3(
			$author$project$Settings$get,
			$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
			_List_Nil,
			qfield('tags'));
		var mfield = function (k) {
			return A2(
				$author$project$Settings$at,
				_List_fromArray(
					[
						$author$project$Settings$field('metadata'),
						$author$project$Settings$field(k)
					]),
				question.settings);
		};
		var mlicence = function (name) {
			return A2(
				$elm_community$list_extra$List$Extra$find,
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.name;
					},
					$elm$core$Basics$eq(name)),
				model.licences);
		}(
			$author$project$Settings$getters.string(
				mfield('licence')));
		var metadata_field = function (o) {
			return A2(
				$author$project$QuestionEditor$labelled_field,
				ui,
				{
					help: o.help,
					id: o.id,
					label: o.label,
					setter: qset,
					settings: mfield(o.id),
					settings_prefix: _List_Nil
				});
		};
		var licence_field = A2(
			metadata_field,
			{help: $elm$core$Maybe$Nothing, id: 'licence', label: 'Licence'},
			$author$project$QuestionEditor$select_property(
				A2(
					$elm$core$List$cons,
					_Utils_Tuple2('', 'None specified'),
					A2(
						$elm$core$List$map,
						function (l) {
							return _Utils_Tuple2(l.name, l.short_name);
						},
						model.licences))));
		var ability_levels = A3(
			$author$project$Settings$get,
			$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_saved_ability_level),
			_List_Nil,
			qfield('ability_levels'));
		var ability_level_fields = A2(
			$elm$core$List$map,
			function (framework) {
				var ability_level_options = A2(
					$elm$core$List$map,
					function (level) {
						return {
							description: level.description,
							label: level.name,
							value: _Utils_Tuple2(framework.name, level.name)
						};
					},
					framework.levels);
				return A3(
					$author$project$QuestionEditor$labelled_field,
					ui,
					{
						help: $elm$core$Maybe$Nothing,
						id: 'ability_levels-' + $author$project$Util$fi(framework.pk),
						label: framework.name,
						setter: qset,
						settings: qfield('ability_levels'),
						settings_prefix: _List_Nil
					},
					A4($author$project$QuestionEditor$custom_multi_select_property, $elm$core$Tuple$second, $author$project$QuestionEditor$decode_saved_ability_level, $author$project$QuestionEditor$encode_saved_ability_level, ability_level_options));
			},
			model.ability_frameworks);
		var ability_levels_field = A2(
			$author$project$QuestionEditor$grouped_fields,
			{
				help: $elm$core$Maybe$Nothing,
				id: 'ability_levels',
				label: 'Ability levels',
				setter: qset,
				settings: qfield('ability_levels'),
				settings_prefix: _List_Nil
			},
			ability_level_fields);
		return {
			attributes: _List_Nil,
			contents: function (_v84) {
				return $elm$core$List$concat(
					_List_fromArray(
						[
							_List_fromArray(
							[
								A2(
								$elm$html$Html$fieldset,
								_List_Nil,
								$elm$core$List$concat(
									_List_fromArray(
										[
											question_name_field.view,
											question_parts_mode_field.view,
											question_description_field.view,
											_List_fromArray(
											[
												ui.help_block(
												_List_fromArray(
													[
														A2(
														$elm$html$Html$p,
														_List_Nil,
														_List_fromArray(
															[
																A2(ui.helplink, 'Description', 'the description field'),
																$elm$html$Html$text('Try to answer the following questions here:')
															])),
														A2(
														$elm$html$Html$ul,
														_List_Nil,
														_List_fromArray(
															[
																A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('What is this question used for?')
																	])),
																A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('What does this question assess?')
																	])),
																A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('What does the student have to do?')
																	])),
																A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('How is the question randomised?')
																	])),
																A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('Are there any implementation details that editors should be aware of?')
																	]))
															]))
													]))
											])
										]))),
								A2(
								$elm$html$Html$fieldset,
								_List_Nil,
								$elm$core$List$concat(
									_List_fromArray(
										[
											_List_fromArray(
											[
												A2(
												$elm$html$Html$legend,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text('Tags')
													]))
											]),
											A2(
											$elm$core$List$concatMap,
											function ($) {
												return $.view;
											},
											tags_fields)
										]))),
								A2(
								$elm$html$Html$fieldset,
								_List_Nil,
								$elm$core$List$concat(
									_List_fromArray(
										[
											_List_fromArray(
											[
												A2(
												$elm$html$Html$legend,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text('Metadata')
													])),
												A2(
												$elm$html$Html$dl,
												_List_Nil,
												_List_fromArray(
													[
														A2(
														$elm$html$Html$dt,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Author')
															])),
														A2(
														$elm$html$Html$dd,
														_List_Nil,
														$elm$core$List$concat(
															_List_fromArray(
																[
																	_List_fromArray(
																	[
																		$author$project$Ui$raw_html_string(model.author.link)
																	]),
																	function () {
																	var _v85 = model.transfer_ownership_url;
																	if (_v85.$ === 'Just') {
																		var url = _v85.a;
																		return _List_fromArray(
																			[
																				A2(
																				$elm$html$Html$a,
																				_List_fromArray(
																					[
																						$elm$html$Html$Attributes$class('btn warning'),
																						$elm$html$Html$Attributes$href(url)
																					]),
																				_List_fromArray(
																					[
																						$elm$html$Html$text('Transfer ownership')
																					]))
																			]);
																	} else {
																		return _List_Nil;
																	}
																}()
																]))),
														A2(
														$elm$html$Html$dt,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Project')
															])),
														A2(
														$elm$html$Html$dd,
														_List_Nil,
														$elm$core$List$concat(
															_List_fromArray(
																[
																	_List_fromArray(
																	[
																		A2(
																		$elm$html$Html$a,
																		_List_fromArray(
																			[
																				$elm$html$Html$Attributes$href(model.project.url),
																				$elm$html$Html$Attributes$target('_blank')
																			]),
																		_List_fromArray(
																			[
																				$elm$html$Html$text(model.project.name)
																			]))
																	]),
																	function () {
																	var _v86 = model.move_project_url;
																	if (_v86.$ === 'Just') {
																		var url = _v86.a;
																		return _List_fromArray(
																			[
																				A2(
																				$elm$html$Html$a,
																				_List_fromArray(
																					[
																						$elm$html$Html$Attributes$class('btn warning'),
																						$elm$html$Html$Attributes$href(url)
																					]),
																				_List_fromArray(
																					[
																						$elm$html$Html$text('Move to another project')
																					]))
																			]);
																	} else {
																		return _List_Nil;
																	}
																}()
																]))),
														A2(
														$elm$html$Html$dt,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Licence')
															])),
														A2(
														$elm$html$Html$dd,
														_List_Nil,
														$elm$core$List$concat(
															_List_fromArray(
																[
																	licence_field.view,
																	function () {
																	var _v87 = A2(
																		$elm$core$Maybe$andThen,
																		function ($) {
																			return $.url;
																		},
																		mlicence);
																	if (_v87.$ === 'Nothing') {
																		return _List_Nil;
																	} else {
																		var url = _v87.a;
																		return _List_fromArray(
																			[
																				A2(
																				$elm$html$Html$a,
																				_List_fromArray(
																					[
																						$elm$html$Html$Attributes$href(url),
																						$elm$html$Html$Attributes$target('_blank')
																					]),
																				_List_fromArray(
																					[
																						$elm$html$Html$text('Licence information')
																					]))
																			]);
																	}
																}()
																])))
													]))
											])
										])))
							]),
							ability_levels_field.view
						]));
			},
			fields: _Utils_ap(
				_List_fromArray(
					[question_name_field, question_parts_mode_field, licence_field, ability_levels_field]),
				tags_fields)
		};
	}();
	var preamble_tab = function () {
		var javascript_preamble_field = A3(
			$author$project$QuestionEditor$labelled_field,
			ui,
			{
				help: $elm$core$Maybe$Nothing,
				id: 'preamble-js',
				label: 'JavaScript',
				setter: qset,
				settings: A2(
					$author$project$Settings$at,
					_List_fromArray(
						[
							$author$project$Settings$field('preamble'),
							$author$project$Settings$field('js')
						]),
					question.settings),
				settings_prefix: _List_Nil
			},
			$author$project$QuestionEditor$code_property);
		var css_preamble_field = A3(
			$author$project$QuestionEditor$labelled_field,
			ui,
			{
				help: $elm$core$Maybe$Nothing,
				id: 'preamble-css',
				label: 'CSS',
				setter: qset,
				settings: A2(
					$author$project$Settings$at,
					_List_fromArray(
						[
							$author$project$Settings$field('preamble'),
							$author$project$Settings$field('css')
						]),
					question.settings),
				settings_prefix: _List_Nil
			},
			$author$project$QuestionEditor$code_property);
		return {
			attributes: _List_Nil,
			contents: function (_v83) {
				return _List_fromArray(
					[
						ui.help_block(
						_List_fromArray(
							[
								A2(ui.helplink, 'preamble', 'the preamble'),
								$elm$html$Html$text('Add styling to the question\u0027s display and write a script to run when the question is created.')
							])),
						A2(
						$elm$html$Html$fieldset,
						_List_Nil,
						$elm$core$List$concat(
							_List_fromArray(
								[javascript_preamble_field.view, css_preamble_field.view])))
					]);
			},
			fields: _List_fromArray(
				[javascript_preamble_field, css_preamble_field])
		};
	}();
	var parts_mode = function (s) {
		if (s === 'explore') {
			return $author$project$QuestionEditor$ExploreMode;
		} else {
			return $author$project$QuestionEditor$AllPartsMode;
		}
	}(
		$author$project$Settings$getters.string(
			qfield('partsMode')));
	var notation_options = A2(
		$elm$core$Result$withDefault,
		_List_fromArray(
			[
				_Utils_Tuple2('standard', 'Standard')
			]),
		A2(
			$elm$json$Json$Decode$decodeValue,
			A2(
				$elm$json$Json$Decode$map,
				$elm$core$Dict$toList,
				A2(
					$elm$json$Json$Decode$at,
					_List_fromArray(
						['jme', 'notations']),
					$elm$json$Json$Decode$dict(
						A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string)))),
			model.numbas));
	var next_parts_from = function (pp) {
		return A2(
			$elm$core$List$filterMap,
			function (i) {
				return A2($elm_community$list_extra$List$Extra$getAt, i, top_parts);
			},
			A3(
				$author$project$Settings$get,
				$elm$json$Json$Decode$list(
					A2($elm$json$Json$Decode$field, 'otherPart', $elm$json$Json$Decode$int)),
				_List_Nil,
				A2($author$project$Settings$atField, 'nextParts', pp.settings)));
	};
	var reachable_parts = function () {
		var visit = F2(
			function (seen, queue) {
				visit:
				while (true) {
					if (!queue.b) {
						return seen;
					} else {
						var _v81 = queue.a;
						var ppath = _v81.a;
						var pp = _v81.b;
						var rest = queue.b;
						if (A2($elm$core$List$member, ppath, seen)) {
							var $temp$seen = seen,
								$temp$queue = rest;
							seen = $temp$seen;
							queue = $temp$queue;
							continue visit;
						} else {
							var $temp$seen = A2($elm$core$List$cons, ppath, seen),
								$temp$queue = _Utils_ap(
								rest,
								next_parts_from(pp));
							seen = $temp$seen;
							queue = $temp$queue;
							continue visit;
						}
					}
				}
			});
		return A2(
			visit,
			_List_Nil,
			A2($elm$core$List$take, 1, top_parts));
	}();
	var icon = ui.icon;
	var functions = $author$project$Settings$getters.list(
		A2($author$project$Settings$atField, 'functions', question.settings));
	var remove_function = function (i) {
		return set_functions(
			A2($elm_community$list_extra$List$Extra$removeAt, i, functions));
	};
	var function_tabs = A2(
		$elm$core$List$indexedMap,
		F2(
			function (i, _function) {
				var type_options = $elm$core$List$sort(
					$elm_community$list_extra$List$Extra$unique(
						A2(
							$elm$core$List$cons,
							_Utils_Tuple2('?', 'anything'),
							A2(
								$elm$core$List$map,
								function (t) {
									return _Utils_Tuple2(t, t);
								},
								model.jme_types))));
				var fsettings = A2(
					$author$project$Settings$at,
					_List_fromArray(
						[
							$author$project$Settings$field('functions'),
							$author$project$Settings$index(i)
						]),
					question.settings);
				var parameters = $author$project$Settings$getters.list(
					A2($author$project$Settings$atField, 'parameters', fsettings));
				var set_parameters = A3(
					$author$project$Settings$setList,
					qset,
					$elm$core$Basics$identity,
					A2($author$project$Settings$atField, 'parameters', fsettings));
				var remove_parameter = function (pi) {
					return set_parameters(
						A2($elm_community$list_extra$List$Extra$removeAt, pi, parameters));
				};
				var fprefix_id = function (id) {
					return 'function-' + ($author$project$Util$fi(i) + ('-' + id));
				};
				var ffield = function (k) {
					return A2($author$project$Settings$atField, k, fsettings);
				};
				var function_field = function (o) {
					return A2(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Nothing,
							id: fprefix_id(o.id),
							label: o.label,
							setter: qset,
							settings: ffield(o.id),
							settings_prefix: _List_Nil
						});
				};
				var function_definition_field = A2(
					function_field,
					{id: 'definition', label: 'Definition'},
					$author$project$QuestionEditor$code_property);
				var function_language_field = A2(
					function_field,
					{id: 'language', label: 'Language'},
					$author$project$QuestionEditor$select_property(
						_List_fromArray(
							[
								_Utils_Tuple2('jme', 'JME'),
								_Utils_Tuple2('javascript', 'JavaScript')
							])));
				var function_name_field = A2(
					function_field,
					{id: 'name', label: 'Name'},
					$author$project$QuestionEditor$text_property);
				var function_output_field = A2(
					function_field,
					{id: 'outtype', label: 'Output type'},
					$author$project$QuestionEditor$select_property(type_options));
				var function_fields = _List_fromArray(
					[function_name_field, function_output_field, function_language_field, function_definition_field]);
				var name = $author$project$Settings$getters.string(
					ffield('name'));
				var fcomputed = A2(
					$author$project$Settings$at,
					_List_fromArray(
						[
							$author$project$Settings$field('functions'),
							$author$project$Settings$index(i)
						]),
					question.computed);
				var parameter_rows = A2(
					$elm$core$List$indexedMap,
					F2(
						function (pi, parameter) {
							var psettings = A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('parameters'),
										$author$project$Settings$index(pi)
									]),
								fsettings);
							var type_ = $author$project$Settings$getters.string(
								A2($author$project$Settings$atField, 'type', psettings));
							var pprefix_id = function (id) {
								return fprefix_id(
									'parameter-' + ($author$project$Util$fi(pi) + ('-' + id)));
							};
							var pcomputed = A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('parameters'),
										$author$project$Settings$index(pi)
									]),
								fcomputed);
							var parameter_name_field = A2(
								$author$project$QuestionEditor$text_property,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: pprefix_id('name'),
									label: 'Name',
									setter: qset,
									settings: A2($author$project$Settings$atField, 'name', psettings),
									settings_prefix: _List_Nil
								});
							var is_custom_type = A3(
								$author$project$Settings$get,
								$elm$json$Json$Decode$bool,
								!A2(
									$elm$core$List$member,
									type_,
									A2($elm$core$List$map, $elm$core$Tuple$first, type_options)),
								A2($author$project$Settings$atField, 'type', pcomputed));
							var parameter_custom_type_field = A2(
								$author$project$Property$visibleIf,
								is_custom_type,
								A2(
									$author$project$QuestionEditor$text_property,
									ui,
									{
										help: $elm$core$Maybe$Nothing,
										id: pprefix_id('customType'),
										label: 'Custom type',
										setter: qset,
										settings: A2($author$project$Settings$atField, 'customType', psettings),
										settings_prefix: _List_Nil
									}));
							var parameter_type_field = A5(
								$author$project$QuestionEditor$select_or_custom_property,
								is_custom_type,
								_Utils_ap(
									A2(
										$elm$core$List$map,
										function (_v79) {
											var t = _v79.a;
											var l = _v79.b;
											return _Utils_Tuple2(
												$elm$core$Maybe$Just(t),
												l);
										},
										type_options),
									_List_fromArray(
										[
											_Utils_Tuple2($elm$core$Maybe$Nothing, 'custom')
										])),
								_List_Nil,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: pprefix_id('type'),
									label: 'Type',
									setter: A2(
										$elm$core$Basics$composeR,
										$author$project$QuestionEditor$ChangeQuestionSetting($author$project$QuestionEditor$CustomisableFinalSetting),
										$author$project$QuestionEditor$UpdateQuestion),
									settings: A2($author$project$Settings$atField, 'type', psettings),
									settings_prefix: _List_Nil
								});
							return {custom_type: parameter_custom_type_field, name: parameter_name_field, type_: parameter_type_field};
						}),
					parameters);
				var parameter_fields = A2(
					$elm$core$List$concatMap,
					function (row) {
						return _List_fromArray(
							[row.name, row.type_, row.custom_type]);
					},
					parameter_rows);
				var add_parameter = set_parameters(
					_Utils_ap(
						parameters,
						_List_fromArray(
							[$elm$json$Json$Encode$null])));
				var fview = {
					attributes: _List_Nil,
					contents: function (_v78) {
						return _List_fromArray(
							[
								A2(
								$elm$html$Html$fieldset,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('vertical')
									]),
								$elm$core$List$concat(
									_List_fromArray(
										[
											_List_fromArray(
											[
												A3(
												ui.button,
												'danger',
												_List_fromArray(
													[
														$elm$html$Html$Events$onClick(
														remove_function(i))
													]),
												_List_fromArray(
													[
														ui.icon('remove'),
														$elm$html$Html$text('Delete this function')
													]))
											]),
											function_name_field.view,
											A2(
											$author$project$Ui$visibleIf,
											!_Utils_eq(parameters, _List_Nil),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$table,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('parameters')
														]),
													_List_fromArray(
														[
															A2(
															$elm$html$Html$caption,
															_List_Nil,
															_List_fromArray(
																[
																	$elm$html$Html$text('Parameters')
																])),
															A2(
															$elm$html$Html$thead,
															_List_Nil,
															_List_fromArray(
																[
																	A2(
																	$elm$html$Html$tr,
																	_List_Nil,
																	_List_fromArray(
																		[
																			A2(
																			$elm$html$Html$th,
																			_List_Nil,
																			_List_fromArray(
																				[
																					$elm$html$Html$text('Name')
																				])),
																			A2(
																			$elm$html$Html$th,
																			_List_Nil,
																			_List_fromArray(
																				[
																					$elm$html$Html$text('Type')
																				])),
																			A2($elm$html$Html$th, _List_Nil, _List_Nil)
																		]))
																])),
															A2(
															$elm$html$Html$tbody,
															_List_Nil,
															A2(
																$elm$core$List$indexedMap,
																F2(
																	function (pi, prow) {
																		return A2(
																			$elm$html$Html$tr,
																			_List_Nil,
																			_List_fromArray(
																				[
																					A2($elm$html$Html$td, _List_Nil, prow.name.view),
																					A2(
																					$elm$html$Html$td,
																					_List_Nil,
																					$elm$core$List$concat(
																						_List_fromArray(
																							[prow.type_.view, prow.custom_type.view]))),
																					A2(
																					$elm$html$Html$td,
																					_List_Nil,
																					_List_fromArray(
																						[
																							A3(
																							ui.button,
																							'danger xs',
																							_List_fromArray(
																								[
																									$elm$html$Html$Events$onClick(
																									remove_parameter(pi))
																								]),
																							_List_fromArray(
																								[
																									ui.icon('remove'),
																									$elm$html$Html$text('Delete this parameter')
																								]))
																						]))
																				]));
																	}),
																parameter_rows))
														]))
												])),
											_List_fromArray(
											[
												A3(
												ui.button,
												'default',
												_List_fromArray(
													[
														$elm$html$Html$Events$onClick(add_parameter)
													]),
												_List_fromArray(
													[
														ui.icon('add'),
														$elm$html$Html$text('Add a parameter')
													]))
											]),
											function_output_field.view,
											function_language_field.view,
											function_definition_field.view
										])))
							]);
					},
					fields: _Utils_ap(function_fields, parameter_fields)
				};
				return {
					icon: $elm$core$Maybe$Nothing,
					id: $author$project$QuestionEditor$function_tab_id(i),
					label: $author$project$Tabber$SimpleLabel(
						($elm$core$String$trim(name) !== '') ? name : 'Unnamed function'),
					tabbers: _List_Nil,
					view: fview
				};
			}),
		functions);
	var functions_tabber = $author$project$Tabber$Tabber(
		{allow_empty: true, name: 'functions', reorderable: true, tabs: function_tabs});
	var extensions_tab = function () {
		var view_extension = function (extension) {
			var id = 'use-extension-' + $author$project$Util$fi(extension.pk);
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$a,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$href(extension.url),
							$author$project$Aria$label('Documentation for the ' + (extension.name + ' extension')),
							$elm$html$Html$Attributes$title('Documentation for the ' + (extension.name + ' extension')),
							$elm$html$Html$Attributes$target('help')
						]),
					_List_fromArray(
						[
							ui.icon('help')
						])),
					$elm$html$Html$text(' '),
					A2(
					$elm$html$Html$a,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$href(extension.edit_url),
							$author$project$Aria$label('Edit the ' + (extension.name + ' extension')),
							$elm$html$Html$Attributes$title('Edit the ' + (extension.name + ' extension')),
							$elm$html$Html$Attributes$target('_blank')
						]),
					_List_fromArray(
						[
							ui.icon('pencil')
						]))
				]);
		};
		var toggle_extension = F2(
			function (extension, use) {
				return function (v) {
					return $author$project$QuestionEditor$UpdateQuestion(
						A2(
							$author$project$QuestionEditor$ChangeQuestionSetting,
							$author$project$QuestionEditor$FinalSetting,
							_Utils_Tuple2(
								v,
								_List_fromArray(
									[
										$author$project$Settings$field('extensions')
									]))));
				}(
					A2(
						$elm$json$Json$Encode$list,
						$elm$json$Json$Encode$string,
						$elm$core$Set$toList(
							A2(
								use ? $elm$core$Set$insert : $elm$core$Set$remove,
								extension.location,
								used_extensions))));
			});
		var shown_extensions = A3(
			$author$project$FilterList$filter,
			function (extension) {
				return _List_fromArray(
					[extension.name, extension.location]);
			},
			model.extensions,
			model.extension_search);
		var extension_toggle_list = A2(
			$author$project$Ui$toggle_list,
			{
				id_for: function (e) {
					return 'use-extension-' + $author$project$Util$fi(e.pk);
				},
				is_checked: function (e) {
					return A2($elm$core$Set$member, e.location, used_extensions);
				},
				label_for: function ($) {
					return $.name;
				},
				toggle: toggle_extension,
				view_item: view_extension
			},
			ui);
		var _v75 = A2(
			$elm$core$List$partition,
			function (e) {
				return A2($elm$core$List$member, e, shown_extensions);
			},
			model.extensions);
		var searched_extensions = _v75.a;
		var other_extensions = _v75.b;
		return {
			attributes: _List_Nil,
			contents: function (_v76) {
				return $elm$core$List$concat(
					_List_fromArray(
						[
							_List_fromArray(
							[
								ui.help_block(
								_List_fromArray(
									[
										A2(ui.helplink, 'question-extensions', 'extensions'),
										$elm$html$Html$text('Select extensions to use in this question.')
									])),
								A2(
								$elm$html$Html$label,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$for('extension-search')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Search for an extension')
									])),
								$elm$html$Html$text(' '),
								A2(
								$elm$html$Html$input,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$type_('search'),
										$elm$html$Html$Attributes$id('extension-search'),
										$elm$html$Html$Attributes$value(
										$author$project$FilterList$get_query(model.extension_search)),
										$elm$html$Html$Events$onInput($author$project$QuestionEditor$SetExtensionSearch)
									]),
								_List_Nil)
							]),
							function () {
							if (!searched_extensions.b) {
								return _List_Nil;
							} else {
								return _List_fromArray(
									[
										extension_toggle_list(searched_extensions),
										A2($elm$html$Html$hr, _List_Nil, _List_Nil)
									]);
							}
						}(),
							_List_fromArray(
							[
								extension_toggle_list(other_extensions)
							])
						]));
			},
			fields: _List_Nil
		};
	}();
	var explore_penalty_options = A2(
		$elm$core$List$map,
		function (v) {
			return _Utils_Tuple2(v, v);
		},
		A3(
			$author$project$Settings$get,
			A2(
				$elm$json$Json$Decode$map,
				$elm$core$List$filterMap($elm$core$Basics$identity),
				$elm$json$Json$Decode$list(
					$elm$json$Json$Decode$oneOf(
						_List_fromArray(
							[
								A2(
								$elm$json$Json$Decode$map,
								$elm$core$Maybe$Just,
								A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string)),
								$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
							])))),
			_List_Nil,
			A2($author$project$Settings$atField, 'penalties', question.settings)));
	var constants_tab = function () {
		var set_custom_constants = function (list) {
			return $author$project$QuestionEditor$UpdateQuestion(
				A2(
					$author$project$QuestionEditor$ChangeQuestionSetting,
					$author$project$QuestionEditor$FinalSetting,
					_Utils_Tuple2(
						A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, list),
						_List_fromArray(
							[
								$author$project$Settings$field('constants')
							]))));
		};
		var custom_constants = $author$project$Settings$getters.list(
			qfield('constants'));
		var constant_rows = A2(
			$elm$core$List$indexedMap,
			F2(
				function (i, constant) {
					var cprefix_id = function (id) {
						return 'custom-constant-' + ($author$project$Util$fi(i) + ('-' + id));
					};
					var cat = _List_fromArray(
						[
							$author$project$Settings$field('constants'),
							$author$project$Settings$index(i)
						]);
					var csettings = A2($author$project$Settings$at, cat, question.settings);
					var constant_name_field = A2(
						$author$project$QuestionEditor$text_property,
						ui,
						{
							help: $elm$core$Maybe$Nothing,
							id: cprefix_id('name'),
							label: 'Name',
							setter: qset,
							settings: A2($author$project$Settings$atField, 'name', csettings),
							settings_prefix: _List_Nil
						});
					var constant_tex_field = A2(
						$author$project$QuestionEditor$latex_property,
						ui,
						{
							help: $elm$core$Maybe$Nothing,
							id: cprefix_id('tex'),
							label: 'LaTeX',
							setter: qset,
							settings: A2($author$project$Settings$atField, 'tex', csettings),
							settings_prefix: _List_Nil
						});
					var constant_value_field = A3(
						$author$project$QuestionEditor$jme_property,
						{notation: 'standard'},
						ui,
						{
							help: $elm$core$Maybe$Nothing,
							id: cprefix_id('value'),
							label: 'Value',
							setter: qset,
							settings: A2($author$project$Settings$atField, 'value', csettings),
							settings_prefix: _List_Nil
						});
					return {name: constant_name_field, tex: constant_tex_field, value: constant_value_field};
				}),
			custom_constants);
		var builtin_constants = A2(
			$elm$core$Result$withDefault,
			_List_Nil,
			A2(
				$elm$json$Json$Decode$decodeValue,
				A2(
					$elm$json$Json$Decode$at,
					_List_fromArray(
						['jme', 'builtin_constants']),
					$elm$json$Json$Decode$list(
						A2(
							$elm_community$json_extra$Json$Decode$Extra$andMap,
							$elm$json$Json$Decode$oneOf(
								_List_fromArray(
									[
										A2($elm$json$Json$Decode$field, 'enabled', $elm$json$Json$Decode$bool),
										$elm$json$Json$Decode$succeed(true)
									])),
							A2(
								$elm_community$json_extra$Json$Decode$Extra$andMap,
								A2($elm$json$Json$Decode$field, 'value', $elm$json$Json$Decode$value),
								A2(
									$elm_community$json_extra$Json$Decode$Extra$andMap,
									A2($elm$json$Json$Decode$field, 'tex', $elm$json$Json$Decode$string),
									A2(
										$elm_community$json_extra$Json$Decode$Extra$andMap,
										A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
										$elm$json$Json$Decode$succeed($author$project$QuestionEditor$BuiltinConstant))))))),
				model.numbas));
		var default_used_builtin_constants = $elm$core$Set$fromList(
			A2(
				$elm$core$List$concatMap,
				$elm$core$String$split(','),
				A2(
					$elm$core$List$map,
					function ($) {
						return $.name;
					},
					A2(
						$elm$core$List$filter,
						function ($) {
							return $.enabled;
						},
						builtin_constants))));
		var used_builtin_constants = A3(
			$author$project$Settings$get,
			A2(
				$elm$json$Json$Decode$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Dict$toList,
					A2(
						$elm$core$Basics$composeR,
						$elm$core$List$map($elm$core$Tuple$first),
						A2(
							$elm$core$Basics$composeR,
							$elm$core$List$concatMap(
								$elm$core$String$split(',')),
							$elm$core$Set$fromList))),
				$elm$json$Json$Decode$dict($elm$json$Json$Decode$bool)),
			default_used_builtin_constants,
			A2($author$project$Settings$atField, 'builtin_constants', question.settings));
		var toggle_builtin_constant = F2(
			function (constant, use) {
				return function (v) {
					return $author$project$QuestionEditor$UpdateQuestion(
						A2(
							$author$project$QuestionEditor$ChangeQuestionSetting,
							$author$project$QuestionEditor$FinalSetting,
							_Utils_Tuple2(
								v,
								_List_fromArray(
									[
										$author$project$Settings$field('builtin_constants')
									]))));
				}(
					$elm$json$Json$Encode$object(
						A2(
							$elm$core$List$map,
							function (v) {
								return _Utils_Tuple2(
									v,
									$elm$json$Json$Encode$bool(true));
							},
							$elm$core$Set$toList(
								A2(
									use ? $elm$core$Set$insert : $elm$core$Set$remove,
									constant.name,
									used_builtin_constants)))));
			});
		var builtin_constant_descriptions = $elm$core$Dict$fromList(
			_List_fromArray(
				[
					_Utils_Tuple2('e', 'Base of the natural logarithm'),
					_Utils_Tuple2('pi', 'Ratio of a circle\u0027s perimeter to its diameter'),
					_Utils_Tuple2('i', '$\u005Csqrt{-1}$')
				]));
		var add_custom_constant = set_custom_constants(
			_Utils_ap(
				custom_constants,
				_List_fromArray(
					[$elm$json$Json$Encode$null])));
		return {
			attributes: _List_Nil,
			contents: function (_v74) {
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$fieldset,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('vertical')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$legend,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Built-in constants')
									])),
								ui.help_block(
								_List_fromArray(
									[
										$elm$html$Html$text('Tick the built-in constants you wish to include in this question.')
									])),
								A3(
								$author$project$Ui$toggle_list,
								{
									id_for: function (c) {
										return 'use-builtin-constant-' + c.name;
									},
									is_checked: A2(
										$elm$core$Basics$composeR,
										function ($) {
											return $.name;
										},
										A2(
											$elm$core$Basics$composeR,
											$elm$core$String$split(','),
											$elm$core$List$any(
												function (n) {
													return A2($elm$core$Set$member, n, used_builtin_constants);
												}))),
									label_for: function ($) {
										return $.name;
									},
									toggle: toggle_builtin_constant,
									view_item: function (c) {
										return _List_Nil;
									}
								},
								ui,
								builtin_constants)
							])),
						A2(
						$elm$html$Html$fieldset,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('vertical')
							]),
						$elm$core$List$concat(
							_List_fromArray(
								[
									_List_fromArray(
									[
										A2(
										$elm$html$Html$legend,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text('Custom constants')
											])),
										ui.help_block(
										_List_fromArray(
											[
												$elm$html$Html$text('Define other constants used in this question. You can define constants in terms of the built-in constants, even if they\u0027re disabled.')
											]))
									]),
									A2(
									$author$project$Ui$visibleIf,
									!_Utils_eq(custom_constants, _List_Nil),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$table,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$id('custom-constants')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$thead,
													_List_Nil,
													_List_fromArray(
														[
															A2(
															$elm$html$Html$tr,
															_List_Nil,
															_List_fromArray(
																[
																	A2(
																	$elm$html$Html$th,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Names')
																		])),
																	A2(
																	$elm$html$Html$th,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Value')
																		])),
																	A2(
																	$elm$html$Html$th,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('LaTeX')
																		])),
																	A2($elm$html$Html$th, _List_Nil, _List_Nil)
																]))
														])),
													A2(
													$elm$html$Html$tbody,
													_List_Nil,
													A2(
														$elm$core$List$indexedMap,
														F2(
															function (i, row) {
																return A2(
																	$elm$html$Html$tr,
																	_List_Nil,
																	_List_fromArray(
																		[
																			A2($elm$html$Html$td, _List_Nil, row.name.view),
																			A2($elm$html$Html$td, _List_Nil, row.value.view),
																			A2($elm$html$Html$td, _List_Nil, row.tex.view),
																			A2(
																			$elm$html$Html$td,
																			_List_Nil,
																			_List_fromArray(
																				[
																					A3(
																					ui.button,
																					'danger xs',
																					_List_fromArray(
																						[
																							$elm$html$Html$Events$onClick(
																							set_custom_constants(
																								A2($elm_community$list_extra$List$Extra$removeAt, i, custom_constants)))
																						]),
																					_List_fromArray(
																						[
																							ui.icon('remove'),
																							$elm$html$Html$text('Delete this constant')
																						]))
																				]))
																		]));
															}),
														constant_rows))
												]))
										])),
									_List_fromArray(
									[
										A3(
										ui.button,
										'primary',
										_List_fromArray(
											[
												$elm$html$Html$Events$onClick(add_custom_constant)
											]),
										_List_fromArray(
											[
												ui.icon('add'),
												$elm$html$Html$text('Add a constant')
											]))
									])
								])))
					]);
			},
			fields: A2(
				$elm$core$List$concatMap,
				function (r) {
					return _List_fromArray(
						[r.name, r.value, r.tex]);
				},
				constant_rows)
		};
	}();
	var all_variables = variables.all;
	var variable_tab = F2(
		function (path, variable) {
			var vsettings_prefix = _List_fromArray(
				[
					$author$project$Settings$field('variables'),
					$author$project$Settings$field(
					$author$project$QuestionEditor$name_of(variable))
				]);
			var vset = A2(
				$elm$core$Basics$composeR,
				$author$project$QuestionEditor$ChangeVariableSetting,
				A2(
					$elm$core$Basics$composeR,
					$author$project$QuestionEditor$UpdateVariable(path),
					$author$project$QuestionEditor$UpdateQuestion));
			var vfield = function (k) {
				return A2($author$project$Settings$atField, k, variable.settings);
			};
			var vstring = A2($elm$core$Basics$composeR, vfield, $author$project$Settings$getters.string);
			var vfloat = A2(
				$elm$core$Basics$composeR,
				vstring,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$String$toFloat,
					$elm$core$Maybe$withDefault(0)));
			var vbool = A2($elm$core$Basics$composeR, vfield, $author$project$Settings$getters.bool);
			var variable_name = vstring('name');
			var variable_label = (variable_name === '') ? 'Unnamed' : variable_name;
			var tset = A2(
				$elm$core$Basics$composeR,
				$author$project$QuestionEditor$ChangeVariableTemplateSetting,
				A2(
					$elm$core$Basics$composeR,
					$author$project$QuestionEditor$UpdateVariable(path),
					$author$project$QuestionEditor$UpdateQuestion));
			var references = variable.references;
			var prefix_id = function (s) {
				return 'variable-' + ($author$project$QuestionEditor$variable_path_to_id(path) + ('-' + s));
			};
			var template_field = function (o) {
				return A2(
					$author$project$QuestionEditor$labelled_field,
					ui,
					{
						help: o.help,
						id: prefix_id('-template-' + o.id),
						label: o.label,
						setter: tset,
						settings: A2(
							$author$project$Settings$at,
							_List_fromArray(
								[
									$author$project$Settings$field('template'),
									$author$project$Settings$field(o.id)
								]),
							variable.computed),
						settings_prefix: vsettings_prefix
					});
			};
			var variable_field = function (o) {
				return A2(
					$author$project$QuestionEditor$labelled_field,
					ui,
					{
						help: o.help,
						id: prefix_id(o.id),
						label: o.label,
						setter: vset,
						settings: vfield(o.id),
						settings_prefix: vsettings_prefix
					});
			};
			var variable_can_override_field = A2(
				variable_field,
				{
					help: $elm$core$Maybe$Just('exams overriding variable values'),
					id: 'can_override',
					label: 'Can an exam override the value of this variable?'
				},
				$author$project$QuestionEditor$boolean_property);
			var variable_description_field = A2(
				variable_field,
				{help: $elm$core$Maybe$Nothing, id: 'description', label: 'Description'},
				$author$project$QuestionEditor$content_property);
			var variable_name_field = A2(
				variable_field,
				{help: $elm$core$Maybe$Nothing, id: 'name', label: 'Name'},
				$author$project$QuestionEditor$text_property);
			var names = $elm$core$Set$fromList(
				$author$project$QuestionEditor$variable_names(variable));
			var used_by = A2(
				$elm$core$List$map,
				A2($elm$core$Basics$composeR, $elm$core$Tuple$second, $author$project$QuestionEditor$variable_names),
				A2(
					$elm$core$List$filter,
					A2(
						$elm$core$Basics$composeR,
						$elm$core$Tuple$second,
						A2(
							$elm$core$Basics$composeR,
							$author$project$QuestionEditor$dependencies_of,
							A2(
								$elm$core$Basics$composeR,
								$elm$core$Set$fromList,
								A2(
									$elm$core$Basics$composeR,
									$elm$core$Set$intersect(names),
									$elm$core$Basics$neq($elm$core$Set$empty))))),
					all_variables));
			var mvalue = variable.value;
			var locked = variables.is_locked(variable);
			var jme_template = function () {
				var value_field = A2(
					template_field,
					{help: $elm$core$Maybe$Nothing, id: 'code', label: 'Value'},
					$author$project$QuestionEditor$code_property);
				return {
					fields: _List_fromArray(
						[value_field]),
					id: 'anything',
					label: 'JME code',
					view: $elm$core$List$concat(
						_List_fromArray(
							[
								value_field.view,
								_List_fromArray(
								[
									A2(ui.labelled_helplink, 'jme-functions', 'JME function reference')
								])
							]))
				};
			}();
			var inline_text_field = function (o) {
				return A3(
					$author$project$QuestionEditor$custom_text_property,
					_List_fromArray(
						[
							$author$project$Aria$label(o.label)
						]),
					ui,
					{
						help: o.help,
						id: o.id,
						label: o.label,
						setter: tset,
						settings: A2(
							$author$project$Settings$at,
							_List_fromArray(
								[
									$author$project$Settings$field('template'),
									$author$project$Settings$field(o.id)
								]),
							variable.computed),
						settings_prefix: vsettings_prefix
					});
			};
			var errors_by_aspect = function (aspect) {
				if ((mvalue.$ === 'Just') && (mvalue.a.$ === 'Err')) {
					var errs = mvalue.a.a;
					return A2(
						$elm$core$List$map,
						$elm$core$Tuple$second,
						A2(
							$elm$core$List$filter,
							A2(
								$elm$core$Basics$composeR,
								$elm$core$Tuple$first,
								$elm$core$Basics$eq(aspect)),
							errs));
				} else {
					return _List_Nil;
				}
			};
			var name_errors = errors_by_aspect($author$project$QuestionEditor$NameError);
			var value_errors = errors_by_aspect($author$project$QuestionEditor$ValueError);
			var dependencies = $author$project$QuestionEditor$dependencies_of(variable);
			var definition_errors = errors_by_aspect($author$project$QuestionEditor$DefinitionError);
			var cfield = function (k) {
				return A2($author$project$Settings$atField, k, variable.computed);
			};
			var builtin_templateTypes = function () {
				var string_value_field = A2(
					template_field,
					{help: $elm$core$Maybe$Nothing, id: 'string', label: 'Value'},
					$author$project$QuestionEditor$text_property);
				var step_field = inline_text_field(
					{help: $elm$core$Maybe$Nothing, id: 'step', label: 'Step size'});
				var min_field = inline_text_field(
					{help: $elm$core$Maybe$Nothing, id: 'min', label: 'Minimum'});
				var max_field = inline_text_field(
					{help: $elm$core$Maybe$Nothing, id: 'max', label: 'Maximum'});
				var long_plain_value_field = A2(
					template_field,
					{help: $elm$core$Maybe$Nothing, id: 'string', label: 'Value'},
					$author$project$QuestionEditor$code_property);
				var list_of_strings_fields = function () {
					var stored_values = $elm$core$List$reverse(
						A2(
							$elm_community$list_extra$List$Extra$dropWhile,
							$elm$core$Basics$eq(''),
							$elm$core$List$reverse(
								A3(
									$author$project$Settings$get,
									$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
									_List_Nil,
									A2(
										$author$project$Settings$at,
										_List_fromArray(
											[
												$author$project$Settings$field('template'),
												$author$project$Settings$field('values')
											]),
										variable.computed)))));
					var values = _Utils_ap(
						stored_values,
						_List_fromArray(
							['']));
					return A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, v) {
								return A3(
									$author$project$QuestionEditor$custom_text_property,
									_List_fromArray(
										[
											$author$project$Aria$label(
											'Number ' + $author$project$Util$fi(i))
										]),
									ui,
									{
										help: $elm$core$Maybe$Nothing,
										id: prefix_id(
											'value-' + $author$project$Util$fi(i)),
										label: 'Number ' + $author$project$Util$fi(i),
										setter: tset,
										settings: A2(
											$author$project$Settings$at,
											_List_fromArray(
												[
													$author$project$Settings$field('template'),
													$author$project$Settings$field('values'),
													$author$project$Settings$index(i)
												]),
											variable.computed),
										settings_prefix: vsettings_prefix
									});
							}),
						values);
				}();
				var list_of_numbers_fields = function () {
					var stored_values = A3(
						$author$project$Settings$get,
						$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
						_List_Nil,
						A2(
							$author$project$Settings$at,
							_List_fromArray(
								[
									$author$project$Settings$field('template'),
									$author$project$Settings$field('values')
								]),
							variable.computed));
					var last_thing = A2(
						$elm$core$Maybe$withDefault,
						'',
						$elm$core$List$head(
							$elm$core$List$reverse(stored_values)));
					var values = _Utils_ap(
						stored_values,
						(last_thing === '') ? _List_Nil : _List_fromArray(
							['']));
					return A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, v) {
								return A3(
									$author$project$QuestionEditor$custom_text_property,
									_List_fromArray(
										[
											$author$project$Aria$label(
											'Number ' + $author$project$Util$fi(i))
										]),
									ui,
									{
										help: $elm$core$Maybe$Nothing,
										id: prefix_id(
											'value-' + $author$project$Util$fi(i)),
										label: 'Number ' + $author$project$Util$fi(i),
										setter: tset,
										settings: A2(
											$author$project$Settings$at,
											_List_fromArray(
												[
													$author$project$Settings$field('template'),
													$author$project$Settings$field('values'),
													$author$project$Settings$index(i)
												]),
											variable.computed),
										settings_prefix: vsettings_prefix
									});
							}),
						values);
				}();
				var json_value_field = A2(
					template_field,
					{help: $elm$core$Maybe$Nothing, id: 'json', label: 'Value'},
					$author$project$QuestionEditor$code_property);
				var isTemplate_field = A2(
					template_field,
					{help: $elm$core$Maybe$Nothing, id: 'isTemplate', label: 'Is this a template?'},
					$author$project$QuestionEditor$boolean_property);
				var expression_field = A2(
					template_field,
					{help: $elm$core$Maybe$Nothing, id: 'expression', label: 'Expression'},
					$author$project$QuestionEditor$code_property);
				var content_value_field = A2(
					template_field,
					{help: $elm$core$Maybe$Nothing, id: 'string', label: 'Value'},
					$author$project$QuestionEditor$content_property);
				return _List_fromArray(
					[
						jme_template,
						{
						fields: _List_fromArray(
							[min_field, max_field, step_field]),
						id: 'range',
						label: 'Range of numbers',
						view: _List_fromArray(
							[
								A2(
								$elm$html$Html$p,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('inline-fields')
									]),
								$elm$core$List$concat(
									_List_fromArray(
										[
											_List_fromArray(
											[
												$elm$html$Html$text('Numbers between ')
											]),
											min_field.view,
											_List_fromArray(
											[
												$elm$html$Html$text(' and ')
											]),
											max_field.view,
											_List_fromArray(
											[
												$elm$html$Html$text(' (inclusive) with step size ')
											]),
											step_field.view
										])))
							])
					},
						{
						fields: _List_fromArray(
							[min_field, max_field, step_field]),
						id: 'randrange',
						label: 'Random number from a range',
						view: _List_fromArray(
							[
								A2(
								$elm$html$Html$p,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('inline-fields')
									]),
								$elm$core$List$concat(
									_List_fromArray(
										[
											_List_fromArray(
											[
												$elm$html$Html$text('A random number between ')
											]),
											min_field.view,
											_List_fromArray(
											[
												$elm$html$Html$text(' and ')
											]),
											max_field.view,
											_List_fromArray(
											[
												$elm$html$Html$text(' (inclusive) with step size ')
											]),
											step_field.view
										])))
							])
					},
						{
						fields: _List_fromArray(
							[string_value_field, isTemplate_field]),
						id: 'string',
						label: 'Short text string',
						view: $elm$core$List$concat(
							_List_fromArray(
								[
									string_value_field.view,
									_List_fromArray(
									[
										ui.help_block(
										_List_fromArray(
											[
												$elm$html$Html$text('(text string)')
											]))
									]),
									isTemplate_field.view
								]))
					},
						{
						fields: _List_fromArray(
							[long_plain_value_field, isTemplate_field]),
						id: 'long plain string',
						label: 'Long plain text string',
						view: $elm$core$List$concat(
							_List_fromArray(
								[
									long_plain_value_field.view,
									_List_fromArray(
									[
										ui.help_block(
										_List_fromArray(
											[
												$elm$html$Html$text('(text string)')
											]))
									]),
									isTemplate_field.view
								]))
					},
						{
						fields: _List_fromArray(
							[content_value_field, isTemplate_field]),
						id: 'long string',
						label: 'Formatted text',
						view: $elm$core$List$concat(
							_List_fromArray(
								[
									content_value_field.view,
									_List_fromArray(
									[
										ui.help_block(
										_List_fromArray(
											[
												$elm$html$Html$text('(text string)')
											]))
									]),
									isTemplate_field.view
								]))
					},
						{
						fields: _List_fromArray(
							[expression_field]),
						id: 'mathematical expression',
						label: 'Abstract mathematical expression',
						view: $elm$core$List$concat(
							_List_fromArray(
								[expression_field.view]))
					},
						{
						fields: list_of_numbers_fields,
						id: 'list of numbers',
						label: 'List of numbers',
						view: $elm$core$List$concat(
							_List_fromArray(
								[
									_List_fromArray(
									[
										A2(
										$elm$html$Html$label,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text('Value')
											]))
									]),
									A2(
									$elm$core$List$concatMap,
									function ($) {
										return $.view;
									},
									list_of_numbers_fields)
								]))
					},
						{
						fields: list_of_strings_fields,
						id: 'list of strings',
						label: 'List of short text strings',
						view: $elm$core$List$concat(
							_List_fromArray(
								[
									_List_fromArray(
									[
										A2(
										$elm$html$Html$label,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text('Value')
											]))
									]),
									A2(
									$elm$core$List$concatMap,
									function ($) {
										return $.view;
									},
									list_of_strings_fields)
								]))
					},
						{
						fields: _List_fromArray(
							[json_value_field]),
						id: 'json',
						label: 'JSON data',
						view: $elm$core$List$concat(
							_List_fromArray(
								[
									json_value_field.view,
									_List_fromArray(
									[
										A3(
										ui.button,
										'',
										_List_fromArray(
											[
												$elm$html$Html$Events$onClick(
												$author$project$QuestionEditor$UpdateQuestion(
													A2($author$project$QuestionEditor$UpdateVariable, path, $author$project$QuestionEditor$PrettyPrintJSON)))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('Clean up formatting')
											]))
									])
								]))
					}
					]);
			}();
			var templateTypes = builtin_templateTypes;
			var templateType = A2(
				$elm$core$Maybe$withDefault,
				jme_template,
				A2(
					$elm_community$list_extra$List$Extra$find,
					A2(
						$elm$core$Basics$composeR,
						function ($) {
							return $.id;
						},
						$elm$core$Basics$eq(
							vstring('templateType'))),
					templateTypes));
			var variable_data_type_field = A2(
				variable_field,
				{
					help: $elm$core$Maybe$Just('data type'),
					id: 'templateType',
					label: 'Data type'
				},
				$author$project$QuestionEditor$select_property(
					A2(
						$elm$core$List$map,
						function (t) {
							return _Utils_Tuple2(t.id, t.label);
						},
						templateTypes)));
			var vview = {
				attributes: _List_Nil,
				contents: function (_v65) {
					return $elm$core$List$concat(
						_List_fromArray(
							[
								_List_fromArray(
								[
									A2(
									$elm$html$Html$fieldset,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('vertical')
										]),
									$elm$core$List$concat(
										_List_fromArray(
											[
												_List_fromArray(
												[
													A3(
													ui.button,
													'danger',
													_List_fromArray(
														[
															$elm$html$Html$Events$onClick(
															$author$project$QuestionEditor$UpdateQuestion(
																$author$project$QuestionEditor$DeleteVariable(path)))
														]),
													_List_fromArray(
														[
															ui.icon('remove'),
															$elm$html$Html$text('Delete this variable')
														]))
												]),
												_List_fromArray(
												[
													A2(
													$elm$html$Html$p,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text(
															$elm$core$Debug$toString(
																A2($elm$core$Dict$get, 'variables', model.tab_state)))
														]))
												]),
												variable_name_field.view,
												A2(
												$author$project$Ui$visibleIf,
												!_Utils_eq(name_errors, _List_Nil),
												_List_fromArray(
													[
														A2(
														ui.alert,
														'warning',
														A2(
															$elm$core$List$map,
															function (err) {
																return A2(
																	$elm$html$Html$p,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$author$project$Ui$raw_html_string(err)
																		]));
															},
															name_errors))
													])),
												variable_data_type_field.view,
												templateType.view,
												A2(
												$author$project$Ui$visibleIf,
												!_Utils_eq(definition_errors, _List_Nil),
												_List_fromArray(
													[
														A2(
														ui.alert,
														'warning',
														A2(
															$elm$core$List$map,
															function (err) {
																return A2(
																	$elm$html$Html$p,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$author$project$Ui$raw_html_string(err)
																		]));
															},
															definition_errors))
													])),
												variable_description_field.view,
												variable_can_override_field.view
											])))
								]),
								function () {
								if (mvalue.$ === 'Just') {
									if (mvalue.a.$ === 'Ok') {
										var value = mvalue.a.a;
										return _List_fromArray(
											[
												A2(
												$elm$html$Html$section,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('generated-value well')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$h3,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Generated value'),
																$elm$html$Html$text(': '),
																A2(
																$elm$html$Html$small,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('datatype')
																	]),
																function () {
																	var _v67 = $author$project$QuestionEditor$variable_type(variable);
																	if (_v67.$ === 'Just') {
																		var type_ = _v67.a;
																		return _List_fromArray(
																			[
																				$elm$html$Html$text(type_)
																			]);
																	} else {
																		return _List_fromArray(
																			[
																				$elm$html$Html$text('Unknown type')
																			]);
																	}
																}())
															])),
														$author$project$Ui$jme_value(
														{abbreviate: false, value: value}),
														A2(
														$elm$html$Html$p,
														_List_Nil,
														_List_fromArray(
															[
																A3(
																ui.button,
																'info',
																_List_fromArray(
																	[
																		$elm$html$Html$Events$onClick(
																		$author$project$QuestionEditor$UpdateQuestion(
																			A2($author$project$QuestionEditor$LockVariable, path, !locked))),
																		$author$project$Aria$pressed(locked)
																	]),
																locked ? _List_fromArray(
																	[
																		A2(ui.titled_icon, 'locked', 'Currently locked.'),
																		$elm$html$Html$text('Unlock this variable\u0027s value. (editor only)')
																	]) : _List_fromArray(
																	[
																		A2(ui.titled_icon, 'unlocked', 'Currently unlocked.'),
																		$elm$html$Html$text('Lock this variable\u0027s value. (editor only)')
																	]))
															]))
													]))
											]);
									} else {
										var errs = mvalue.a.a;
										if (!value_errors.b) {
											return _List_Nil;
										} else {
											return _List_fromArray(
												[
													A2(
													ui.alert,
													'warning',
													_Utils_ap(
														_List_fromArray(
															[
																A2(
																$elm$html$Html$h4,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('Error')
																	]))
															]),
														A2($elm$core$List$map, $author$project$Ui$raw_html_string, value_errors)))
												]);
										}
									}
								} else {
									return _List_Nil;
								}
							}(),
								function () {
								if (!dependencies.b) {
									return _List_Nil;
								} else {
									return _List_fromArray(
										[
											A2(
											$elm$html$Html$section,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('dependencies')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$h3,
													_List_Nil,
													_List_fromArray(
														[
															ui.icon('from'),
															$elm$html$Html$text(' Depends on')
														])),
													A2(
													$elm$html$Html$ul,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('list-inline')
														]),
													A2(
														$elm$core$List$map,
														function (d) {
															return A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		$author$project$QuestionEditor$variable_link(d)
																	]));
														},
														dependencies))
												]))
										]);
								}
							}(),
								function () {
								if (!used_by.b) {
									return _List_Nil;
								} else {
									return _List_fromArray(
										[
											A2(
											$elm$html$Html$section,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('used-by')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$h3,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('Used by '),
															ui.icon('to')
														])),
													A2(
													$elm$html$Html$ul,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('list-inline')
														]),
													A2(
														$elm$core$List$map,
														function (d) {
															return A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		A2(
																		$elm$html$Html$a,
																		_List_fromArray(
																			[
																				$elm$html$Html$Attributes$href('#'),
																				$elm$html$Html$Events$onClick(
																				$author$project$QuestionEditor$UpdateQuestion(
																					$author$project$QuestionEditor$ShowVariable(d))),
																				$elm$html$Html$Attributes$class('monospace btn info')
																			]),
																		_List_fromArray(
																			[
																				$elm$html$Html$text(
																				A2($elm$core$String$join, ', ', d))
																			]))
																	]));
														},
														used_by))
												]))
										]);
								}
							}(),
								function () {
								if (!references.b) {
									return _List_Nil;
								} else {
									return _List_fromArray(
										[
											A2(
											$elm$html$Html$section,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('references')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$h3,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('References '),
															ui.icon('to')
														])),
													A2(
													$elm$html$Html$ul,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('list-inline')
														]),
													A2(
														$elm$core$List$map,
														function (_v72) {
															var address = _v72.a;
															var field_ref = _v72.b;
															return A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		A2($author$project$QuestionEditor$field_link, ui, field_ref)
																	]));
														},
														references))
												]))
										]);
								}
							}()
							]));
				},
				fields: _Utils_ap(
					_List_fromArray(
						[variable_name_field, variable_data_type_field, variable_description_field, variable_can_override_field]),
					templateType.fields)
			};
			return {
				icon: $elm$core$Maybe$Nothing,
				id: $author$project$QuestionEditor$variable_tab_id(variable),
				label: $author$project$Tabber$SimpleLabel(variable_label),
				tabbers: _List_Nil,
				view: vview
			};
		});
	var grouped_variable_tabs = A2(
		$elm$core$List$indexedMap,
		F2(
			function (gi, group) {
				return _Utils_Tuple2(
					group,
					A2(
						$elm$core$List$indexedMap,
						F2(
							function (vi, variable) {
								return _Utils_Tuple2(
									variable,
									A2(
										variable_tab,
										_Utils_Tuple2(gi, vi),
										variable));
							}),
						group.variables));
			}),
		question.variable_groups);
	var variables_tabber = $author$project$Tabber$Tabber(
		{
			allow_empty: true,
			name: 'variables',
			reorderable: true,
			tabs: A2(
				$elm$core$List$map,
				$elm$core$Tuple$second,
				$elm$core$List$concat(
					A2($elm$core$List$map, $elm$core$Tuple$second, grouped_variable_tabs)))
		});
	var variables_tab = {
		attributes: _List_fromArray(
			[
				$elm$html$Html$Attributes$class('tabbed-sidebar')
			]),
		contents: function (_v58) {
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$nav,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('variables')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('Variables')
								])),
							A2(
							$elm$html$Html$menu,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('list-unstyled')
								]),
							$elm$core$List$concat(
								_List_fromArray(
									[
										A2(
										$elm$core$List$map,
										function (_v59) {
											var _v60 = _v59.a;
											var gi = _v60.a;
											var group = _v60.b;
											var variable_tabs = _v59.b;
											return A2(
												$elm$html$Html$li,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('variable-group')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$header,
														_List_Nil,
														_List_fromArray(
															[
																A2(
																$elm$html$Html$input,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$value(group.name),
																		$elm$html$Html$Events$onInput(
																		A2(
																			$elm$core$Basics$composeR,
																			$author$project$QuestionEditor$SetVariableGroupName(gi),
																			$author$project$QuestionEditor$UpdateQuestion)),
																		$elm$html$Html$Attributes$disabled(group.locked_name),
																		$elm$html$Html$Attributes$placeholder('Unnamed group')
																	]),
																_List_Nil)
															])),
														A2(
														$elm$html$Html$table,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$id(
																$author$project$QuestionEditor$variable_group_id(gi))
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$thead,
																_List_Nil,
																_List_fromArray(
																	[
																		A2(
																		$elm$html$Html$tr,
																		_List_Nil,
																		_List_fromArray(
																			[
																				A2(
																				$elm$html$Html$th,
																				_List_Nil,
																				_List_fromArray(
																					[
																						$author$project$Ui$sr_only('Properties')
																					])),
																				A2(
																				$elm$html$Html$th,
																				_List_Nil,
																				_List_fromArray(
																					[
																						$elm$html$Html$text('Name')
																					])),
																				A2(
																				$elm$html$Html$th,
																				_List_Nil,
																				_List_fromArray(
																					[
																						$elm$html$Html$text('Type')
																					])),
																				A2(
																				$elm$html$Html$th,
																				_List_Nil,
																				_List_fromArray(
																					[
																						$elm$html$Html$text('Generated Value')
																					]))
																			]))
																	])),
																A3(
																$elm$html$Html$Keyed$node,
																'tbody',
																_List_Nil,
																A2(
																	$elm$core$List$indexedMap,
																	F2(
																		function (vi, _v61) {
																			var tab_index = _v61.a;
																			var _v62 = _v61.b;
																			var variable = _v62.a;
																			var vtab = _v62.b;
																			var vfield = function (k) {
																				return A2($author$project$Settings$atField, k, variable.settings);
																			};
																			var path = _Utils_Tuple2(gi, vi);
																			var vtarget = $author$project$Reorder$DropItem(path);
																			var mtype = $author$project$QuestionEditor$variable_type(variable);
																			var locked = variables.is_locked(variable);
																			var is_selected = A3($author$project$Tabber$tab_is_selected, vtab, variables_tabber, model.tab_state);
																			var cfield = function (k) {
																				return A2($author$project$Settings$atField, k, variable.computed);
																			};
																			return _Utils_Tuple2(
																				$author$project$Util$fi(variable.id),
																				A2(
																					$elm$html$Html$tr,
																					$elm$core$List$concat(
																						_List_fromArray(
																							[
																								_List_fromArray(
																								[
																									$elm$html$Html$Events$onClick(
																									$author$project$QuestionEditor$UpdateTab(
																										A2(
																											$author$project$Tabber$SetTab,
																											'variables',
																											$author$project$QuestionEditor$variable_tab_id(variable)))),
																									$elm$html$Html$Attributes$id(
																									$author$project$QuestionEditor$variable_row_id(
																										_Utils_Tuple2(gi, vi))),
																									$elm$html$Html$Attributes$classList(
																									A2($author$project$Reorder$drag_classes, rvmodel, vtarget))
																								]),
																								A2(
																								$elm$core$List$map,
																								$elm$html$Html$Attributes$map($author$project$QuestionEditor$DragVariable),
																								$author$project$Reorder$draggable_attributes(vtarget)),
																								A2(
																								$elm$core$List$map,
																								$elm$html$Html$Attributes$map($author$project$QuestionEditor$DragVariable),
																								$author$project$Reorder$drop_attributes(vtarget))
																							])),
																					_List_fromArray(
																						[
																							A2(
																							$elm$html$Html$td,
																							_List_fromArray(
																								[
																									$elm$html$Html$Attributes$class('properties')
																								]),
																							$elm$core$List$concat(
																								_List_fromArray(
																									[
																										$author$project$QuestionEditor$variable_is_random(variable) ? _List_fromArray(
																										[
																											A2(ui.titled_icon, 'random', 'This variable is a source of randomisation')
																										]) : _List_Nil,
																										locked ? _List_fromArray(
																										[
																											A2(ui.titled_icon, 'locked', 'This variable\u0027s value is locked. (editor only)')
																										]) : _List_Nil
																									]))),
																							A2(
																							$elm$html$Html$td,
																							_List_fromArray(
																								[
																									$elm$html$Html$Attributes$class('name')
																								]),
																							_List_fromArray(
																								[
																									A6($author$project$Tabber$tab_button, ui, $author$project$QuestionEditor$UpdateTab, model.tab_state, variables_tabber, vtab, tab_index)
																								])),
																							A2(
																							$elm$html$Html$td,
																							_List_fromArray(
																								[
																									$elm$html$Html$Attributes$class('type')
																								]),
																							function () {
																								if (mtype.$ === 'Just') {
																									var type_ = mtype.a;
																									return _List_fromArray(
																										[
																											$elm$html$Html$text(type_)
																										]);
																								} else {
																									return _List_Nil;
																								}
																							}()),
																							A2(
																							$elm$html$Html$td,
																							_List_fromArray(
																								[
																									$elm$html$Html$Attributes$class('value')
																								]),
																							function () {
																								var _v64 = variable.value;
																								if (_v64.$ === 'Just') {
																									if (_v64.a.$ === 'Ok') {
																										var value = _v64.a.a;
																										return _List_fromArray(
																											[
																												$author$project$Ui$jme_value(
																												{abbreviate: true, value: value})
																											]);
																									} else {
																										var err = _v64.a.a;
																										return _List_fromArray(
																											[
																												A2(
																												$elm$html$Html$span,
																												_List_fromArray(
																													[
																														$elm$html$Html$Attributes$class('truncate warning')
																													]),
																												_List_fromArray(
																													[
																														$author$project$Ui$raw_html_string(
																														A2(
																															$elm$core$String$join,
																															' ',
																															A2($elm$core$List$map, $elm$core$Tuple$second, err)))
																													]))
																											]);
																									}
																								} else {
																									return _List_Nil;
																								}
																							}())
																						])));
																		}),
																	variable_tabs))
															])),
														A3(
														ui.button,
														'',
														_List_fromArray(
															[
																$elm$html$Html$Events$onClick(
																$author$project$QuestionEditor$UpdateQuestion(
																	$author$project$QuestionEditor$AddVariable(gi)))
															]),
														_List_fromArray(
															[
																ui.icon('add'),
																$elm$html$Html$text(
																_Utils_eq(group.variables, _List_Nil) ? 'Add a variable' : 'Add another variable')
															]))
													]));
										},
										$author$project$Reorder$index_collection(grouped_variable_tabs))
									]))),
							A3(
							ui.button,
							'primary',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(
									$author$project$QuestionEditor$UpdateQuestion($author$project$QuestionEditor$RegenerateVariables))
								]),
							_List_fromArray(
								[
									ui.icon('regenerate'),
									$elm$html$Html$text('Regenerate values')
								])),
							A3(
							ui.button,
							'',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(
									$author$project$QuestionEditor$UpdateQuestion($author$project$QuestionEditor$AddVariableGroup))
								]),
							_List_fromArray(
								[
									ui.icon('add'),
									$elm$html$Html$text('New variable group')
								]))
						])),
					view_tabpanel(variables_tabber)
				]);
		},
		fields: _List_Nil
	};
	var all_parts = $author$project$QuestionEditor$unwrap_part_container(question.parts);
	var part_tab = function (_v57) {
		var path = _v57.a;
		var part = _v57.b;
		var term_to_url = A2($elm$core$String$replace, ' ', '-');
		var psettings_prefix = $author$project$QuestionEditor$part_path_to_address(path);
		var pmsg = A2(
			$elm$core$Basics$composeR,
			$author$project$QuestionEditor$UpdatePart(path),
			$author$project$QuestionEditor$UpdateQuestion);
		var pset = A2(
			$elm$core$Basics$composeR,
			$author$project$QuestionEditor$ChangePartSetting($author$project$QuestionEditor$FinalSetting),
			pmsg);
		var psetList = $author$project$Settings$setList(pset);
		var pfield = function (k) {
			return A2($author$project$Settings$atField, k, part.settings);
		};
		var pstring = A2($elm$core$Basics$composeR, pfield, $author$project$Settings$getters.string);
		var pfloat = A2(
			$elm$core$Basics$composeR,
			pstring,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$String$toFloat,
				$elm$core$Maybe$withDefault(0)));
		var precisionType = pstring('precisionType');
		var precisionWord = function () {
			switch (precisionType) {
				case 'dp':
					return 'Digits';
				case 'sigfig':
					return 'Significant figures';
				default:
					return '';
			}
		}();
		var pbool = A2($elm$core$Basics$composeR, pfield, $author$project$Settings$getters.bool);
		var path_string = $author$project$QuestionEditor$part_path_toString(path);
		var prefix_id = function (id) {
			return path_string + ('-' + id);
		};
		var scripts_tab = function () {
			var script_setting = F2(
				function (script, field) {
					return A2(
						$author$project$Settings$at,
						_List_fromArray(
							[
								$author$project$Settings$field('scripts'),
								$author$project$Settings$field(script),
								$author$project$Settings$field(field)
							]),
						part.settings);
				});
			var when_run = F2(
				function (script, label) {
					var long_label = 'When to run the ' + (label + ' script');
					var when_run_field = A4(
						$author$project$QuestionEditor$custom_select_property,
						_List_fromArray(
							[
								$author$project$Aria$label(label),
								$elm$html$Html$Attributes$class('inline')
							]),
						_List_fromArray(
							[
								_Utils_Tuple2('instead', 'instead of'),
								_Utils_Tuple2('after', 'after'),
								_Utils_Tuple2('before', 'before')
							]),
						ui,
						{
							help: $elm$core$Maybe$Nothing,
							id: prefix_id('mark-order'),
							label: long_label,
							setter: pset,
							settings: A2(script_setting, script, 'order'),
							settings_prefix: psettings_prefix
						});
					var nview = _List_fromArray(
						[
							A2(
							$elm$html$Html$p,
							_List_Nil,
							$elm$core$List$concat(
								_List_fromArray(
									[
										_List_fromArray(
										[
											$elm$html$Html$text('Run the ' + (label + ' script '))
										]),
										when_run_field.view,
										_List_fromArray(
										[
											$elm$html$Html$text(' the built-in script.')
										])
									])))
						]);
					return _Utils_update(
						when_run_field,
						{view: nview});
				});
			var validate_when_run_field = A2(when_run, 'validate', 'validation');
			var script_field = F2(
				function (script, o) {
					return A2(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Nothing,
							id: prefix_id(script + ('-' + o.id)),
							label: o.label,
							setter: pset,
							settings: A2(script_setting, script, o.id),
							settings_prefix: psettings_prefix
						});
				});
			var script_mark_field = A3(
				script_field,
				'mark',
				{id: 'script', label: 'Mark student\u0027s answer'},
				$author$project$QuestionEditor$code_property);
			var script_validate_field = A3(
				script_field,
				'validate',
				{id: 'script', label: 'Validate student\u0027s answer'},
				$author$project$QuestionEditor$code_property);
			var script_constructor_field = A3(
				script_field,
				'constructor',
				{id: 'script', label: 'When the part is created'},
				$author$project$QuestionEditor$code_property);
			var mark_when_run_field = A2(when_run, 'mark', 'marking');
			return {
				icon: $elm$core$Maybe$Just('file'),
				id: 'scripts',
				label: $author$project$Tabber$SimpleLabel('Scripts'),
				tabbers: _List_Nil,
				view: {
					attributes: _List_Nil,
					contents: function (_v55) {
						return _List_fromArray(
							[
								ui.help_block(
								_List_fromArray(
									[
										A2(ui.helplink, 'part-scripts', 'part scripts'),
										$elm$html$Html$text('When you need to change the way this part works beyond the available options, you can write JavaScript code to be executed at the times described below.')
									])),
								A2(
								$elm$html$Html$fieldset,
								_List_Nil,
								$elm$core$List$concat(
									_List_fromArray(
										[script_constructor_field.view, script_mark_field.view, mark_when_run_field.view, script_validate_field.view, validate_when_run_field.view])))
							]);
					},
					fields: _List_fromArray(
						[script_constructor_field, script_mark_field, mark_when_run_field, validate_when_run_field])
				}
			};
		}();
		var testing_tab = function () {
			var test_answer_field = A3(
				$author$project$QuestionEditor$labelled_field,
				ui,
				{
					help: $elm$core$Maybe$Nothing,
					id: prefix_id('testing_answer'),
					label: 'Answer',
					setter: A2(
						$elm$core$Basics$composeR,
						$author$project$QuestionEditor$ChangePartSetting($author$project$QuestionEditor$ComputedSetting),
						pmsg),
					settings: A2($author$project$Settings$atField, 'testing_answer', part.computed),
					settings_prefix: psettings_prefix
				},
				$author$project$QuestionEditor$text_property);
			var decode_feedback_message = A2(
				$elm_community$json_extra$Json$Decode$Extra$andMap,
				A2($elm$json$Json$Decode$field, 'scope', $elm$json$Json$Decode$value),
				A2(
					$elm_community$json_extra$Json$Decode$Extra$andMap,
					A2($elm$json$Json$Decode$field, 'reason', $elm$json$Json$Decode$string),
					A2(
						$elm_community$json_extra$Json$Decode$Extra$andMap,
						A2($elm$json$Json$Decode$field, 'op', $elm$json$Json$Decode$string),
						A2(
							$elm_community$json_extra$Json$Decode$Extra$andMap,
							A2($elm$json$Json$Decode$field, 'message', $elm$json$Json$Decode$value),
							A2(
								$elm_community$json_extra$Json$Decode$Extra$andMap,
								A2($elm$json$Json$Decode$field, 'credit', $elm$json$Json$Decode$float),
								A2(
									$elm_community$json_extra$Json$Decode$Extra$andMap,
									A2($elm$json$Json$Decode$field, 'credit_change', $elm$json$Json$Decode$string),
									$elm$json$Json$Decode$succeed($author$project$QuestionEditor$FeedbackMessage)))))));
			var decode_submit_result = $elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2(
						$elm$json$Json$Decode$map,
						$author$project$QuestionEditor$Answered,
						A2(
							$elm_community$json_extra$Json$Decode$Extra$andMap,
							A2(
								$elm$json$Json$Decode$field,
								'markingFeedback',
								$elm$json$Json$Decode$list(decode_feedback_message)),
							A2(
								$elm_community$json_extra$Json$Decode$Extra$andMap,
								A2($elm$json$Json$Decode$field, 'credit', $elm$json$Json$Decode$float),
								$elm$json$Json$Decode$succeed($author$project$QuestionEditor$MarkingFeedback))))
					]));
			var mresult = A2(
				$author$project$Settings$maybe_get,
				decode_submit_result,
				A2($author$project$Settings$atField, 'submit_answer', part.computed));
			return {
				icon: $elm$core$Maybe$Just('check'),
				id: 'testing',
				label: $author$project$Tabber$SimpleLabel('Testing'),
				tabbers: _List_Nil,
				view: {
					attributes: _List_Nil,
					contents: function (_v53) {
						return $elm$core$List$concat(
							_List_fromArray(
								[
									_List_fromArray(
									[
										A2(
										$elm$html$Html$h4,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text('Test that the marking algorithm works')
											])),
										ui.help_block(
										_List_fromArray(
											[
												A2(
												$elm$html$Html$p,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text('Check that the marking algorithm works with different sets of variables and student answers using the interface below.')
													])),
												A2(
												$elm$html$Html$p,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text('Create unit tests to save expected results and to document how the algorithm should work.')
													]))
											])),
										A3(
										ui.button,
										'warning',
										_List_fromArray(
											[
												$elm$html$Html$Events$onClick(
												$author$project$QuestionEditor$UpdateQuestion($author$project$QuestionEditor$GenerateQuestion))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('generate question')
											]))
									]),
									A2(
									$author$project$Ui$visibleIf,
									!_Utils_eq(question.instance, $elm$core$Maybe$Nothing),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$form,
											_List_fromArray(
												[
													$elm$html$Html$Events$onSubmit(
													pmsg($author$project$QuestionEditor$SubmitAnswer))
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$fieldset,
													_List_Nil,
													$elm$core$List$concat(
														_List_fromArray(
															[
																_List_fromArray(
																[
																	A2(
																	$elm$html$Html$label,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$for(
																			prefix_id('testing_expectedAnswer'))
																		]),
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Expected answer')
																		])),
																	A2(
																	$elm$html$Html$pre,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text(
																			$author$project$Settings$getters.string(
																				A2($author$project$Settings$atField, 'expectedAnswer', part.computed)))
																		]))
																]),
																test_answer_field.view,
																_List_fromArray(
																[
																	A2(
																	$elm$html$Html$button,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('btn primary'),
																			$elm$html$Html$Attributes$type_('submit')
																		]),
																	_List_fromArray(
																		[
																			$elm$html$Html$text('submit')
																		]))
																])
															])))
												]))
										])),
									function () {
									if (mresult.$ === 'Nothing') {
										return _List_fromArray(
											[
												$elm$html$Html$text('not submitted')
											]);
									} else {
										var result = mresult.a.a;
										return _List_fromArray(
											[
												$elm$html$Html$text(
												'submitted: ' + $author$project$Util$ff(result.credit)),
												A2(
												$elm$html$Html$ol,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('feedback-messages')
													]),
												A2(
													$elm$core$List$map,
													function (m) {
														return A2(
															$elm$html$Html$li,
															_List_Nil,
															_List_fromArray(
																[
																	$author$project$Ui$raw_html(m.message)
																]));
													},
													result.messages))
											]);
									}
								}()
								]));
					},
					fields: _List_fromArray(
						[test_answer_field])
				}
			};
		}();
		var part_type_help = function (term) {
			var filename = A2(
				$elm$core$Maybe$withDefault,
				part.type_.name,
				A2(
					$elm$core$Dict$get,
					part.type_.name,
					$elm$core$Dict$fromList(
						_List_fromArray(
							[
								_Utils_Tuple2('jme', 'mathematical-expression'),
								_Utils_Tuple2('patternmatch', 'match-text-pattern'),
								_Utils_Tuple2('1_n_2', 'multiple-choice'),
								_Utils_Tuple2('m_n_2', 'multiple-choice'),
								_Utils_Tuple2('m_n_x', 'multiple-choice')
							]))));
			return 'question/parts/' + (filename + ('.html#term-' + term_to_url(term)));
		};
		var part_tabber_name = 'part-' + path_string;
		var part_help = function (term) {
			return 'question/parts/reference.html#term-' + term_to_url(term);
		};
		var part_field = function (o) {
			return A2(
				$author$project$QuestionEditor$labelled_field,
				ui,
				{
					help: o.help,
					id: prefix_id(o.id),
					label: o.label,
					setter: pset,
					settings: pfield(o.id),
					settings_prefix: psettings_prefix
				});
		};
		var precisionMessage_field = A2(
			part_field,
			{help: $elm$core$Maybe$Nothing, id: 'precisionMessage', label: 'Message if wrong precision'},
			$author$project$QuestionEditor$content_property);
		var precisionPartialCredit_field = A2(
			part_field,
			{help: $elm$core$Maybe$Nothing, id: 'precisionPartialCredit', label: 'Partial credit for wrong precision'},
			$author$project$QuestionEditor$percent_property);
		var precision_field = A2(
			part_field,
			{help: $elm$core$Maybe$Nothing, id: 'precision', label: precisionWord},
			$author$project$QuestionEditor$text_property);
		var prompt_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('the part prompt'),
				id: 'prompt',
				label: 'Prompt'
			},
			$author$project$QuestionEditor$content_property);
		var prompt_tab = {
			icon: $elm$core$Maybe$Just('text'),
			id: 'prompt',
			label: $author$project$Tabber$SimpleLabel('Prompt'),
			tabbers: _List_Nil,
			view: {
				attributes: _List_Nil,
				contents: function (_v52) {
					return _List_fromArray(
						[
							A2(
							$elm$html$Html$fieldset,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('vertical')
								]),
							prompt_field.view)
						]);
				},
				fields: _List_fromArray(
					[prompt_field])
			}
		};
		var showCellAnswerState_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('choice feedback state'),
				id: 'showCellAnswerState',
				label: 'Show choice feedback state?'
			},
			$author$project$QuestionEditor$boolean_property);
		var showCorrectAnswer_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('revealing the correct answer'),
				id: 'showCorrectAnswer',
				label: 'Show correct answer on reveal?'
			},
			$author$project$QuestionEditor$boolean_property);
		var showFeedbackIcon_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('the feedback icon'),
				id: 'showFeedbackIcon',
				label: 'Show score feedback icon?'
			},
			$author$project$QuestionEditor$boolean_property);
		var showPrecisionHint_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('precision restriction hint'),
				id: 'showPrecisionHint',
				label: 'Show precision restriction hint?'
			},
			$author$project$QuestionEditor$boolean_property);
		var strictPrecision_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('trailing zeros'),
				id: 'strictPrecision',
				label: 'Require trailing zeros?'
			},
			$author$project$QuestionEditor$boolean_property);
		var warningType_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('wrong number of answers'),
				id: 'warningType',
				label: 'What to do if wrong number of answers selected'
			},
			$author$project$QuestionEditor$select_property(
				_List_fromArray(
					[
						_Utils_Tuple2('none', 'Do nothing'),
						_Utils_Tuple2('warn', 'Warn'),
						_Utils_Tuple2('prevent', 'Prevent submission')
					])));
		var minMarks_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('minimum marks'),
				id: 'minMarks',
				label: 'Minimum marks'
			},
			$author$project$QuestionEditor$text_property);
		var minAnswers_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('minimum answers'),
				id: 'minAnswers',
				label: 'Minimum answers'
			},
			$author$project$QuestionEditor$text_property);
		var maxMarks_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('maximum marks'),
				id: 'maxMarks',
				label: 'Maximum marks'
			},
			$author$project$QuestionEditor$text_property);
		var maxAnswers_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('maximum answers'),
				id: 'maxAnswers',
				label: 'Maximum answers'
			},
			$author$project$QuestionEditor$text_property);
		var marks_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('marks'),
				id: 'marks',
				label: 'Marks'
			},
			$author$project$QuestionEditor$text_property);
		var marking_algorithm_tab = function () {
			var update_algo = A2($elm$core$Basics$composeR, $author$project$QuestionEditor$UpdateMarkingAlgorithm, pmsg);
			var note_name = function (note) {
				return $author$project$Settings$getters.string(
					A2($author$project$Settings$atField, 'name', note.settings));
			};
			var marking_algorithm = part.marking_algorithm;
			var notes = marking_algorithm.notes;
			var extendBaseMarkingAlgorithm_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('extending the base marking algorithm'),
					id: 'extendBaseMarkingAlgorithm',
					label: 'Extend base marking algorithm?'
				},
				$author$project$QuestionEditor$boolean_property);
			var extendBaseMarkingAlgorithm = pbool('extendBaseMarkingAlgorithm');
			var changed_note_names = $elm$core$Set$fromList(
				A2(
					$elm$core$List$map,
					note_name,
					A2(
						$elm$core$List$filter,
						function ($) {
							return $.changed;
						},
						notes)));
			var shown_notes = A2(
				$elm$core$List$filter,
				function (note) {
					return note.changed || (!A2(
						$elm$core$Set$member,
						note_name(note),
						changed_note_names));
				},
				notes);
			var note_tabs = A2(
				$elm$core$List$map,
				function (_v50) {
					var i = _v50.a;
					var note = _v50.b;
					var nsettings_prefix = _Utils_ap(
						psettings_prefix,
						_List_fromArray(
							[
								$author$project$Settings$field('customMarkingAlgorithm'),
								$author$project$Settings$field('notes'),
								$author$project$Settings$index(i)
							]));
					var nset = A2(
						$elm$core$Basics$composeR,
						$author$project$QuestionEditor$ChangeMarkingAlgorithmNote(i),
						update_algo);
					var nfield = function (k) {
						return A2($author$project$Settings$atField, k, note.settings);
					};
					var note_field = function (o) {
						return A2(
							$author$project$QuestionEditor$labelled_field,
							ui,
							{
								help: $elm$core$Maybe$Nothing,
								id: prefix_id(
									'note-' + $author$project$Util$fi(i)),
								label: o.label,
								setter: nset,
								settings: nfield(o.id),
								settings_prefix: nsettings_prefix
							});
					};
					var note_definition_field = A2(
						note_field,
						{id: 'definition', label: 'Definition'},
						$author$project$QuestionEditor$code_property);
					var note_description_field = A2(
						note_field,
						{id: 'description', label: 'Description'},
						$author$project$QuestionEditor$content_property);
					var note_name_field = A2(
						note_field,
						{id: 'name', label: 'Name'},
						$author$project$QuestionEditor$text_property);
					var nstring = A2($elm$core$Basics$composeR, nfield, $author$project$Settings$getters.string);
					var name = nstring('name');
					return {
						icon: $elm$core$Maybe$Nothing,
						id: $author$project$Util$fi(i),
						label: $author$project$Tabber$SimpleLabel(
							($elm$core$String$trim(name) !== '') ? name : 'Unnamed note'),
						tabbers: _List_Nil,
						view: {
							attributes: _List_Nil,
							contents: function (_v51) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('vertical')
											]),
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A3(
														ui.button,
														'danger',
														_List_fromArray(
															[
																$elm$html$Html$Events$onClick(
																update_algo(
																	$author$project$QuestionEditor$DeleteMarkingAlgorithmNote(i)))
															]),
														_List_fromArray(
															[
																ui.icon('remove'),
																$elm$html$Html$text('Delete this note')
															]))
													]),
													note_name_field.view,
													note_definition_field.view,
													note_description_field.view
												])))
									]);
							},
							fields: _List_fromArray(
								[note_name_field, note_definition_field, note_description_field])
						}
					};
				},
				A2(
					$elm$core$List$filter,
					function (_v49) {
						var note = _v49.b;
						return note.changed || extendBaseMarkingAlgorithm;
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, shown_notes)));
			var notes_tabber = $author$project$Tabber$Tabber(
				{
					allow_empty: false,
					name: prefix_id('marking-algorithm-notes'),
					reorderable: true,
					tabs: note_tabs
				});
			var add_note = update_algo($author$project$QuestionEditor$AddMarkingAlgorithmNote);
			return {
				icon: $elm$core$Maybe$Just('ok'),
				id: 'marking-algorithm',
				label: $author$project$Tabber$SimpleLabel('Marking algorithm'),
				tabbers: _List_fromArray(
					[notes_tabber]),
				view: {
					attributes: _List_Nil,
					contents: function (_v48) {
						return _List_fromArray(
							[
								A2(
								$elm$html$Html$fieldset,
								_List_Nil,
								$elm$core$List$concat(
									_List_fromArray(
										[
											A2($author$project$Ui$visibleIf, part.type_.name !== 'extension', extendBaseMarkingAlgorithm_field.view)
										]))),
								A2(
								$elm$html$Html$section,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('tabbed-sidebar')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$nav,
										_List_Nil,
										_List_fromArray(
											[
												A2(
												view_tablist,
												notes_tabber,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('vertical')
													])),
												A3(
												ui.button,
												'primary',
												_List_fromArray(
													[
														$elm$html$Html$Events$onClick(add_note)
													]),
												_List_fromArray(
													[
														ui.icon('add'),
														$elm$html$Html$text('Add a note')
													]))
											])),
										view_tabpanel(notes_tabber)
									]))
							]);
					},
					fields: _List_fromArray(
						[extendBaseMarkingAlgorithm_field])
				}
			};
		}();
		var kind = A2(
			$elm$core$Maybe$withDefault,
			$author$project$QuestionEditor$TopPart,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				$author$project$QuestionEditor$bottom_index(path)));
		var is_top_level = _Utils_eq(kind, $author$project$QuestionEditor$TopPart);
		var is_step = _Utils_eq(kind, $author$project$QuestionEditor$Step);
		var is_gap = _Utils_eq(kind, $author$project$QuestionEditor$Gap);
		var is_alternative = _Utils_eq(kind, $author$project$QuestionEditor$Alternative);
		var gaps = A2($author$project$QuestionEditor$part_getter, $author$project$QuestionEditor$Gap, part.children);
		var next_parts_tab = function () {
			var suggestGoingBack_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('going back'),
					id: 'suggestGoingBack',
					label: 'Suggest going back to the previous part?'
				},
				$author$project$QuestionEditor$boolean_property);
			var set_next_parts = A3(
				$author$project$Settings$setList,
				pset,
				$elm$core$Basics$identity,
				pfield('nextParts'));
			var references = A2(
				$elm$core$List$filter,
				function (_v47) {
					var ppath = _v47.a;
					var pp = _v47.b;
					return A2(
						$elm$core$List$member,
						path,
						A2(
							$elm$core$List$map,
							$elm$core$Tuple$first,
							next_parts_from(pp)));
				},
				top_parts);
			var reachable = A2($elm$core$List$member, path, reachable_parts);
			var next_part_values = $author$project$Settings$getters.list(
				A2($author$project$Settings$atField, 'nextParts', part.settings));
			var next_parts = A2(
				$elm$core$List$filterMap,
				$elm$core$Basics$identity,
				A2(
					$elm$core$List$indexedMap,
					F2(
						function (i, _v46) {
							var npat = _List_fromArray(
								[
									$author$project$Settings$field('nextParts'),
									$author$project$Settings$index(i)
								]);
							var npsettings = A2($author$project$Settings$at, npat, part.settings);
							var mnp = A2(
								$elm$core$Maybe$andThen,
								function (otherPart) {
									return A2($elm_community$list_extra$List$Extra$getAt, otherPart, top_parts);
								},
								A2(
									$author$project$Settings$maybe_get,
									$elm$json$Json$Decode$int,
									A2($author$project$Settings$atField, 'otherPart', npsettings)));
							return A2(
								$elm$core$Maybe$map,
								function (np) {
									return _Utils_Tuple3(i, npat, np);
								},
								mnp);
						}),
					next_part_values));
			var remove_next_part = function (i) {
				return set_next_parts(
					A2($elm_community$list_extra$List$Extra$removeAt, i, next_part_values));
			};
			var next_parts_views = A2(
				$elm$core$List$map,
				function (_v42) {
					var i = _v42.a;
					var npat = _v42.b;
					var _v43 = _v42.c;
					var npath = _v43.a;
					var np = _v43.b;
					var npsettings = A2($author$project$Settings$at, npat, part.settings);
					var set_variable_replacements = A2(
						psetList,
						$elm$core$Basics$identity,
						A2($author$project$Settings$atField, 'variableReplacements', npsettings));
					var npprefix_id = function (id) {
						return prefix_id(
							'next-part-' + ($author$project$Util$fi(i) + ('-' + id)));
					};
					var npfield = function (k) {
						return A2($author$project$Settings$atField, k, npsettings);
					};
					var penalty = $author$project$Settings$getters.string(
						npfield('penalty'));
					var variable_replacements = A2(
						$elm$core$List$indexedMap,
						F2(
							function (vi, v) {
								return _Utils_Tuple3(
									vi,
									_List_fromArray(
										[
											$author$project$Settings$field('variableReplacements'),
											$author$project$Settings$index(vi)
										]),
									v);
							}),
						$author$project$Settings$getters.list(
							npfield('variableReplacements')));
					var remove_variable_replacement = function (vi) {
						return set_variable_replacements(
							A2(
								$elm_community$list_extra$List$Extra$removeAt,
								vi,
								A2($elm$core$List$map, $author$project$Util$third, variable_replacements)));
					};
					var replaced_variables = A2(
						$elm$core$List$map,
						A2(
							$elm$core$Basics$composeR,
							function (_v45) {
								var s = _v45.b;
								return A2($author$project$Settings$at, s, npsettings);
							},
							A2(
								$elm$core$Basics$composeR,
								$author$project$Settings$atField('variable'),
								$author$project$Settings$getters.string)),
						variable_replacements);
					var unreplaced_variables = $elm$core$List$sort(
						$elm$core$Set$toList(
							function (s) {
								return A2(
									$elm$core$Set$diff,
									$elm$core$Set$fromList(s),
									$elm$core$Set$fromList(replaced_variables));
							}(
								A2(
									$elm$core$List$map,
									A2($elm$core$Basics$composeR, $elm$core$Tuple$second, $author$project$QuestionEditor$name_of),
									all_variables))));
					var npcomputed = A2($author$project$Settings$at, npat, part.computed);
					var variable_replacements_rows = A2(
						$elm$core$List$map,
						function (_v44) {
							var vi = _v44.a;
							var vrat = _v44.b;
							var vrsettings = A2($author$project$Settings$at, vrat, npsettings);
							var vrcomputed = A2($author$project$Settings$at, vrat, npcomputed);
							var vr_prefix_id = function (id) {
								return npprefix_id(
									'variable-replacement-' + ($author$project$Util$fi(i) + ('-' + id)));
							};
							var variable = $author$project$Settings$getters.string(
								A2($author$project$Settings$atField, 'variable', vrsettings));
							var gap_definitions = A2(
								$elm$core$List$indexedMap,
								F2(
									function (gi, gap) {
										var gpath = _Utils_ap(
											path,
											_List_fromArray(
												[
													_Utils_Tuple2($author$project$QuestionEditor$Gap, gi)
												]));
										var gname = A2($author$project$QuestionEditor$part_name, gpath, gap);
										return _Utils_Tuple2(
											$elm$core$Maybe$Just(
												'interpreted_answer[' + ($author$project$Util$fi(gi) + ']')),
											'Student\u0027s answer to \u0022' + (gname + '\u0022'));
									}),
								gaps);
							var definitions = _Utils_ap(
								_List_fromArray(
									[
										_Utils_Tuple2(
										$elm$core$Maybe$Just('interpreted_answer'),
										'Student\u0027s answer to this part')
									]),
								_Utils_ap(
									gap_definitions,
									_List_fromArray(
										[
											_Utils_Tuple2(
											$elm$core$Maybe$Just('credit'),
											'Credit awarded'),
											_Utils_Tuple2($elm$core$Maybe$Nothing, 'JME expression')
										])));
							var definition = $author$project$Settings$getters.string(
								A2($author$project$Settings$atField, 'definition', vrsettings));
							var custom_definition_field = A3(
								$author$project$QuestionEditor$unlabelled_field,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: vr_prefix_id('definition-jme'),
									label: 'JME expression for replaced value of ' + variable,
									setter: pset,
									settings: A2($author$project$Settings$atField, 'definition', vrsettings),
									settings_prefix: psettings_prefix
								},
								$author$project$QuestionEditor$custom_text_property);
							var custom_definition = A3(
								$author$project$Settings$get,
								$elm$json$Json$Decode$bool,
								!A2(
									$elm$core$List$member,
									$elm$core$Maybe$Just(definition),
									A2(
										$elm$core$List$map,
										$elm$core$Tuple$first,
										A2($author$project$Util$dropRight, 1, definitions))),
								A2($author$project$Settings$atField, 'availabilityCondition', part.computed));
							var definition_field = A3(
								$author$project$QuestionEditor$unlabelled_field,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: vr_prefix_id('definition'),
									label: 'Value for replaced value of ' + variable,
									setter: A2(
										$elm$core$Basics$composeR,
										$author$project$QuestionEditor$ChangePartSetting($author$project$QuestionEditor$CustomisableFinalSetting),
										pmsg),
									settings: A2($author$project$Settings$atField, 'definition', vrsettings),
									settings_prefix: psettings_prefix
								},
								A2($author$project$QuestionEditor$select_or_custom_property, custom_definition, definitions));
							return {
								fields: _List_fromArray(
									[definition_field, custom_definition_field]),
								view: A2(
									$elm$html$Html$tr,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$td,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('monospace')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text(variable)
												])),
											A2(
											$elm$html$Html$td,
											_List_Nil,
											$elm$core$List$concat(
												_List_fromArray(
													[
														definition_field.view,
														A2($author$project$Ui$visibleIf, custom_definition, custom_definition_field.view)
													]))),
											A2(
											$elm$html$Html$td,
											_List_Nil,
											_List_fromArray(
												[
													A3(
													ui.button,
													'danger',
													_List_fromArray(
														[
															$elm$html$Html$Events$onClick(
															remove_variable_replacement(vi)),
															$author$project$Aria$label('Remove replacement of variable ' + variable)
														]),
													_List_fromArray(
														[
															ui.icon('remove')
														]))
												]))
										]))
							};
						},
						variable_replacements);
					var next_part_field = function (o) {
						return A2(
							$author$project$QuestionEditor$labelled_field,
							ui,
							{
								help: o.help,
								id: npprefix_id(o.id),
								label: o.label,
								setter: pset,
								settings: npfield(o.id),
								settings_prefix: psettings_prefix
							});
					};
					var penaltyAmount_field = A2(
						next_part_field,
						{
							help: $elm$core$Maybe$Just('penalty amount'),
							id: 'penaltyAmount',
							label: 'Amount of penalty'
						},
						$author$project$QuestionEditor$text_property);
					var penalty_field = A2(
						next_part_field,
						{
							help: $elm$core$Maybe$Just('penalty for visiting'),
							id: 'penalty',
							label: 'Penalty to apply when visited'
						},
						$author$project$QuestionEditor$select_property(
							A2(
								$elm$core$List$cons,
								_Utils_Tuple2('', ''),
								explore_penalty_options)));
					var rawLabel_field = A2(
						next_part_field,
						{
							help: $elm$core$Maybe$Just('label'),
							id: 'rawLabel',
							label: 'Label'
						},
						$author$project$QuestionEditor$text_property);
					var showPenaltyHint_field = A2(
						next_part_field,
						{
							help: $elm$core$Maybe$Just('penalty hint'),
							id: 'showPenaltyHint',
							label: 'Show penalty hint?'
						},
						$author$project$QuestionEditor$boolean_property);
					var lockAfterLeaving_field = A2(
						next_part_field,
						{
							help: $elm$core$Maybe$Just('locking after leaving this part'),
							id: 'lockAfterLeaving',
							label: 'Lock this part?'
						},
						$author$project$QuestionEditor$boolean_property);
					var can_make_variable_replacements = !_Utils_eq(all_variables, _List_Nil);
					var availabilityConditions = _List_fromArray(
						[
							_Utils_Tuple2(
							$elm$core$Maybe$Just(''),
							'Always'),
							_Utils_Tuple2(
							$elm$core$Maybe$Just('answered'),
							'When answer submitted'),
							_Utils_Tuple2(
							$elm$core$Maybe$Just('not (answered and correct)'),
							'When unanswered or incorrect'),
							_Utils_Tuple2(
							$elm$core$Maybe$Just('answered and credit<1'),
							'When incorrect'),
							_Utils_Tuple2(
							$elm$core$Maybe$Just('answered and credit=1'),
							'When correct'),
							_Utils_Tuple2($elm$core$Maybe$Nothing, 'Depending on expression')
						]);
					var availabilityCondition_expression_field = A2(
						next_part_field,
						{
							help: $elm$core$Maybe$Just('expression for availability'),
							id: 'availabilityCondition',
							label: 'Available if'
						},
						$author$project$QuestionEditor$text_property);
					var availabilityCondition = $author$project$Settings$getters.string(
						npfield('availabilityCondition'));
					var custom_availabilityCondition = A3(
						$author$project$Settings$get,
						$elm$json$Json$Decode$bool,
						!A2(
							$elm$core$List$member,
							$elm$core$Maybe$Just(availabilityCondition),
							A2(
								$elm$core$List$map,
								$elm$core$Tuple$first,
								A2($author$project$Util$dropRight, 1, availabilityConditions))),
						A2($author$project$Settings$atField, 'availabilityCondition', part.computed));
					var availabilityCondition_field = A3(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Just('availability condition'),
							id: npprefix_id('availabilityCondition'),
							label: 'Availability',
							setter: A2(
								$elm$core$Basics$composeR,
								$author$project$QuestionEditor$ChangePartSetting($author$project$QuestionEditor$CustomisableFinalSetting),
								pmsg),
							settings: npfield('availabilityCondition'),
							settings_prefix: psettings_prefix
						},
						A3($author$project$QuestionEditor$select_or_custom_property, custom_availabilityCondition, availabilityConditions, _List_Nil));
					var add_variable_replacement = function (name) {
						return set_variable_replacements(
							_Utils_ap(
								A2($elm$core$List$map, $author$project$Util$third, variable_replacements),
								_List_fromArray(
									[
										$elm$json$Json$Encode$object(
										_List_fromArray(
											[
												_Utils_Tuple2(
												'variable',
												$elm$json$Json$Encode$string(name)),
												_Utils_Tuple2(
												'definition',
												$elm$json$Json$Encode$string('interpreted_answer'))
											]))
									])));
					};
					return {
						fields: _Utils_ap(
							_List_fromArray(
								[rawLabel_field, lockAfterLeaving_field, availabilityCondition_field, availabilityCondition_expression_field, penalty_field, penaltyAmount_field, showPenaltyHint_field]),
							A2(
								$elm$core$List$concatMap,
								function ($) {
									return $.fields;
								},
								variable_replacements_rows)),
						view: A2(
							$elm$html$Html$article,
							_List_Nil,
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h4,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(
											A2($author$project$QuestionEditor$part_name, npath, np))
										])),
									A3(
									ui.button,
									'danger',
									_List_fromArray(
										[
											$elm$html$Html$Events$onClick(
											remove_next_part(i))
										]),
									_List_fromArray(
										[
											ui.icon('remove'),
											$elm$html$Html$text('Remove this next part option')
										])),
									A2(
									$elm$html$Html$fieldset,
									_List_Nil,
									$elm$core$List$concat(
										_List_fromArray(
											[
												rawLabel_field.view,
												lockAfterLeaving_field.view,
												availabilityCondition_field.view,
												A2($author$project$Ui$visibleIf, custom_availabilityCondition, availabilityCondition_expression_field.view),
												penalty_field.view,
												A2(
												$author$project$Ui$visibleIf,
												penalty !== '',
												$elm$core$List$concat(
													_List_fromArray(
														[penaltyAmount_field.view, showPrecisionHint_field.view, showPenaltyHint_field.view])))
											]))),
									A2(
									$elm$html$Html$fieldset,
									_List_Nil,
									$elm$core$List$concat(
										_List_fromArray(
											[
												_List_fromArray(
												[
													A2(
													$elm$html$Html$legend,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('Variable replacements')
														]))
												]),
												_Utils_eq(variable_replacements, _List_Nil) ? _List_fromArray(
												[
													A2(
													$elm$html$Html$p,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('nothing-here')
														]),
													_List_fromArray(
														[
															$elm$html$Html$text('No variable replacements have been defined for this next part option.')
														]))
												]) : _List_fromArray(
												[
													A2(
													$elm$html$Html$table,
													_List_Nil,
													_List_fromArray(
														[
															A2(
															$elm$html$Html$colgroup,
															_List_Nil,
															_List_fromArray(
																[
																	A2(
																	$elm$html$Html$col,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('name')
																		]),
																	_List_Nil),
																	A2(
																	$elm$html$Html$col,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('value')
																		]),
																	_List_Nil),
																	A2(
																	$elm$html$Html$col,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('controls')
																		]),
																	_List_Nil)
																])),
															A2(
															$elm$html$Html$thead,
															_List_Nil,
															_List_fromArray(
																[
																	A2(
																	$elm$html$Html$tr,
																	_List_Nil,
																	_List_fromArray(
																		[
																			A2(
																			$elm$html$Html$th,
																			_List_Nil,
																			_List_fromArray(
																				[
																					$elm$html$Html$text('Variable')
																				])),
																			A2(
																			$elm$html$Html$th,
																			_List_Nil,
																			_List_fromArray(
																				[
																					$elm$html$Html$text('Value')
																				])),
																			A2($elm$html$Html$td, _List_Nil, _List_Nil)
																		]))
																])),
															A2(
															$elm$html$Html$tbody,
															_List_Nil,
															A2(
																$elm$core$List$map,
																function ($) {
																	return $.view;
																},
																variable_replacements_rows))
														]))
												]),
												A2(
												$author$project$Ui$visibleIf,
												!_Utils_eq(unreplaced_variables, _List_Nil),
												A3(
													ui.dropdown,
													'add-variable-replacement',
													_List_fromArray(
														[
															ui.icon('add'),
															$elm$html$Html$text('Add a variable replacement')
														]),
													A2(
														$elm$core$List$map,
														function (name) {
															return A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		A3(
																		ui.button,
																		'monospace',
																		_List_fromArray(
																			[
																				$elm$html$Html$Events$onClick(
																				add_variable_replacement(name)),
																				A2($elm$html$Html$Attributes$attribute, 'command', 'hide-popover'),
																				A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-variable-replacement-menu')
																			]),
																		_List_fromArray(
																			[
																				$elm$html$Html$text(name)
																			]))
																	]));
														},
														unreplaced_variables)))
											])))
								]))
					};
				},
				next_parts);
			var is_first_part = _Utils_eq(
				path,
				_List_fromArray(
					[
						_Utils_Tuple2($author$project$QuestionEditor$TopPart, 0)
					]));
			var add_next_part = function (index) {
				return set_next_parts(
					_Utils_ap(
						next_part_values,
						_List_fromArray(
							[
								$elm$json$Json$Encode$object(
								_List_fromArray(
									[
										_Utils_Tuple2(
										'otherPart',
										$elm$json$Json$Encode$int(index))
									]))
							])));
			};
			return {
				icon: $elm$core$Maybe$Just('next'),
				id: 'next-parts',
				label: $author$project$Tabber$SimpleLabel('Next parts'),
				tabbers: _List_Nil,
				view: {
					attributes: _List_Nil,
					contents: function (_v40) {
						return $elm$core$List$concat(
							_List_fromArray(
								[
									A2(
									$author$project$Ui$visibleIf,
									!reachable,
									_List_fromArray(
										[
											A2(
											ui.alert,
											'warning',
											_List_fromArray(
												[
													A2(
													$elm$html$Html$p,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('This part can\u0027t be reached by the student.')
														])),
													_Utils_eq(references, _List_Nil) ? A2(
													$elm$html$Html$p,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('Add a \u0022next part\u0022 reference to this part from another part.')
														])) : A2(
													$elm$html$Html$p,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('None of the parts which can lead to this part are reachable either.')
														]))
												]))
										])),
									A2(
									$author$project$Ui$visibleIf,
									!is_first_part,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$fieldset,
											_List_Nil,
											$elm$core$List$concat(
												_List_fromArray(
													[suggestGoingBack_field.view])))
										])),
									_List_fromArray(
									[
										A2(
										$elm$html$Html$h3,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text('Next part options')
											])),
										ui.help_block(
										_List_fromArray(
											[
												A2(ui.helplink, 'next-parts', 'next parts'),
												$elm$html$Html$text('Define the list of parts that the student can visit after this one.')
											]))
									]),
									A2(
									$elm$core$List$map,
									function ($) {
										return $.view;
									},
									next_parts_views),
									A2(
									$author$project$Ui$visibleIf,
									!_Utils_eq(top_parts, _List_Nil),
									A3(
										ui.dropdown,
										'add-next-part',
										_List_fromArray(
											[
												ui.icon('add'),
												$elm$html$Html$text('Add a next part option')
											]),
										A2(
											$elm$core$List$indexedMap,
											F2(
												function (j, _v41) {
													var ppath = _v41.a;
													var pp = _v41.b;
													return A2(
														$elm$html$Html$li,
														_List_Nil,
														_List_fromArray(
															[
																A3(
																ui.button,
																'monospace',
																_List_fromArray(
																	[
																		$elm$html$Html$Events$onClick(
																		add_next_part(j)),
																		A2($elm$html$Html$Attributes$attribute, 'command', 'hide-popover'),
																		A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-next-part-menu')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text(
																		A2($author$project$QuestionEditor$part_name, ppath, pp))
																	]))
															]));
												}),
											top_parts)))
								]));
					},
					fields: _Utils_ap(
						_List_fromArray(
							[suggestGoingBack_field]),
						A2(
							$elm$core$List$concatMap,
							function ($) {
								return $.fields;
							},
							next_parts_views))
				}
			};
		}();
		var fieldIsString = function (field) {
			return !_Utils_eq(
				$elm$core$Maybe$Nothing,
				$elm$core$Result$toMaybe(
					A2(
						$elm$json$Json$Decode$decodeValue,
						$elm$json$Json$Decode$string,
						$author$project$Settings$getters.value(
							pfield(field)))));
		};
		var toggleExpressionField = function (eo) {
			return A3(
				$author$project$QuestionEditor$labelled_field,
				ui,
				{
					help: eo.help,
					id: prefix_id(eo.id),
					label: eo.label,
					setter: pset,
					settings: part.settings,
					settings_prefix: psettings_prefix
				},
				F2(
					function (_v39, o) {
						return A2(
							$author$project$QuestionEditor$property_field,
							o,
							_List_fromArray(
								[
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$type_('checkbox'),
											$elm$html$Html$Attributes$checked(
											fieldIsString(eo.field)),
											$elm$html$Html$Events$onCheck(
											function (b) {
												return pset(
													_Utils_Tuple2(
														b ? $elm$json$Json$Encode$string('') : eo._default,
														_List_fromArray(
															[
																$author$project$Settings$field(eo.field)
															])));
											}),
											$elm$html$Html$Attributes$id(o.id)
										]),
									_List_Nil)
								]));
					}));
		};
		var displayColumns_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('display columns'),
				id: 'displayColumns',
				label: 'Number of display columns'
			},
			$author$project$QuestionEditor$text_property);
		var customName_field = A3(
			$author$project$QuestionEditor$unlabelled_field,
			ui,
			{
				help: $elm$core$Maybe$Nothing,
				id: prefix_id('customName'),
				label: 'Name',
				setter: pset,
				settings: pfield('customName'),
				settings_prefix: psettings_prefix
			},
			$author$project$QuestionEditor$custom_text_property);
		var customMCQMatrix_field = A2(
			part_field,
			{
				help: $elm$core$Maybe$Just('custom matrix expression'),
				id: 'matrix',
				label: 'Custom matrix expression'
			},
			$author$project$QuestionEditor$text_property);
		var customMCQMarking_field = toggleExpressionField(
			{
				_default: A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil),
				field: 'matrix',
				help: $elm$core$Maybe$Just('custom marking matrix'),
				id: 'customMarking',
				label: 'Custom marking matrix?'
			});
		var customMCQMarking = fieldIsString('matrix');
		var control_buttons = A2(
			$elm$core$List$map,
			$elm$core$Tuple$second,
			A2(
				$elm$core$List$filter,
				$elm$core$Tuple$first,
				_List_fromArray(
					[
						_Utils_Tuple2(
						part.type_.name === 'gapfill',
						A3(
							ui.button,
							'xs',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(
									A2($author$project$QuestionEditor$StartAddingPart, path, $author$project$QuestionEditor$Gap)),
									A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-part'),
									A2($elm$html$Html$Attributes$attribute, 'command', 'show-modal')
								]),
							_List_fromArray(
								[
									ui.icon('add'),
									$elm$html$Html$text('Add a gap')
								]))),
						_Utils_Tuple2(
						_Utils_eq(parts_mode, $author$project$QuestionEditor$AllPartsMode) && (is_top_level && part.type_.has_marks),
						A3(
							ui.button,
							'xs',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(
									A2($author$project$QuestionEditor$StartAddingPart, path, $author$project$QuestionEditor$Step)),
									A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-part'),
									A2($elm$html$Html$Attributes$attribute, 'command', 'show-modal')
								]),
							_List_fromArray(
								[
									ui.icon('add'),
									$elm$html$Html$text('Add a step')
								]))),
						_Utils_Tuple2(
						part.type_.has_marks && (!is_alternative),
						A3(
							ui.button,
							'xs',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(
									function () {
										var settings = part.settings;
										var nsettings = A3(
											$author$project$Settings$setAt,
											_List_fromArray(
												[
													$author$project$Settings$field('customName')
												]),
											$elm$json$Json$Encode$string(''),
											A3(
												$author$project$Settings$setAt,
												_List_fromArray(
													[
														$author$project$Settings$field('marks')
													]),
												$elm$json$Json$Encode$string(''),
												settings));
										var npart = _Utils_update(
											part,
											{children: $author$project$QuestionEditor$empty_part_container, settings: nsettings});
										return $author$project$QuestionEditor$UpdateQuestion(
											A3($author$project$QuestionEditor$AddPart, path, $author$project$QuestionEditor$Alternative, npart));
									}())
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Add an alternative')
								]))),
						_Utils_Tuple2(
						true,
						A3(
							ui.button,
							'danger sm',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(
									$author$project$QuestionEditor$UpdateQuestion(
										$author$project$QuestionEditor$DeletePart(path))),
									$elm$html$Html$Attributes$class('btn danger sm')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Delete this part')
								])))
					])));
		var choices_tab = function () {
			var shuffleChoices_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('shuffling choices'),
					id: 'shuffleChoices',
					label: 'Shuffle order of choices?'
				},
				$author$project$QuestionEditor$boolean_property);
			var settings_value = $author$project$Settings$getters.value(part.settings);
			var set_choices = A3(
				$author$project$Settings$setList,
				pset,
				$elm$json$Json$Encode$string,
				pfield('choices'));
			var matrix = A3(
				$author$project$Settings$get,
				$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
				_List_Nil,
				pfield('matrix'));
			var markingMethod_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('marking method'),
					id: 'markingMethod',
					label: 'Marking method'
				},
				$author$project$QuestionEditor$select_property(
					_List_fromArray(
						[
							_Utils_Tuple2('sum ticked cells', 'Sum ticked cells'),
							_Utils_Tuple2('score per matched cell', 'Score per matched cell'),
							_Utils_Tuple2('all-or-nothing', 'All-or-nothing')
						])));
			var markingMethod = pstring('markingMethod');
			var needsMaxMarks = (markingMethod === 'score per matched cell') || (markingMethod === 'all-or-nothing');
			var distractors = A3(
				$author$project$Settings$get,
				$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
				_List_Nil,
				pfield('distractors'));
			var customChoices_field = toggleExpressionField(
				{
					_default: A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil),
					field: 'choices',
					help: $elm$core$Maybe$Just('variable list of choices'),
					id: 'customChoices',
					label: 'Variable list of choices?'
				});
			var customChoices = fieldIsString('choices');
			var choices_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('list of choices'),
					id: 'choices',
					label: 'List of choices'
				},
				$author$project$QuestionEditor$text_property);
			var choices = A3(
				$author$project$Settings$get,
				$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
				_List_Nil,
				pfield('choices'));
			var remove_choice = function (i) {
				return function (s) {
					return pset(
						_Utils_Tuple2(s, _List_Nil));
				}(
					A2(
						$elm$core$Result$withDefault,
						settings_value,
						A2(
							$elm$core$Result$map,
							A2(
								$elm$core$Basics$composeR,
								A2(
									$elm$core$Dict$insert,
									'choices',
									A2(
										$elm$json$Json$Encode$list,
										$elm$json$Json$Encode$string,
										A2($elm_community$list_extra$List$Extra$removeAt, i, choices))),
								A2(
									$elm$core$Basics$composeR,
									A2(
										$elm$core$Dict$insert,
										'matrix',
										A2(
											$elm$json$Json$Encode$list,
											$elm$json$Json$Encode$string,
											A2($elm_community$list_extra$List$Extra$removeAt, i, matrix))),
									A2(
										$elm$core$Basics$composeR,
										A2(
											$elm$core$Dict$insert,
											'distractors',
											A2(
												$elm$json$Json$Encode$list,
												$elm$json$Json$Encode$string,
												A2($elm_community$list_extra$List$Extra$removeAt, i, distractors))),
										A2($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$core$Basics$identity)))),
							A2(
								$elm$json$Json$Decode$decodeValue,
								$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
								settings_value))));
			};
			var choice_fields = A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, choice) {
						return {
							content_field: A3(
								$author$project$QuestionEditor$labelled_field,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: prefix_id(
										'choice-' + $author$project$Util$fi(i)),
									label: 'Content',
									setter: pset,
									settings: A2(
										$author$project$Settings$at,
										_List_fromArray(
											[
												$author$project$Settings$field('choices'),
												$author$project$Settings$index(i)
											]),
										part.settings),
									settings_prefix: psettings_prefix
								},
								$author$project$QuestionEditor$content_property),
							distractor_field: A3(
								$author$project$QuestionEditor$labelled_field,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: prefix_id(
										'choice-' + ($author$project$Util$fi(i) + '-distractor')),
									label: 'Distractor message',
									setter: pset,
									settings: A2(
										$author$project$Settings$at,
										_List_fromArray(
											[
												$author$project$Settings$field('distractors'),
												$author$project$Settings$index(i)
											]),
										part.settings),
									settings_prefix: psettings_prefix
								},
								$author$project$QuestionEditor$text_property),
							marks_field: A3(
								$author$project$QuestionEditor$labelled_field,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: prefix_id(
										'choice-' + ($author$project$Util$fi(i) + '-marks')),
									label: 'Marks',
									setter: pset,
									settings: A2(
										$author$project$Settings$at,
										_List_fromArray(
											[
												$author$project$Settings$field('matrix'),
												$author$project$Settings$index(i)
											]),
										part.settings),
									settings_prefix: psettings_prefix
								},
								$author$project$QuestionEditor$text_property)
						};
					}),
				choices);
			return {
				icon: $elm$core$Maybe$Just('list'),
				id: 'choices',
				label: $author$project$Tabber$SimpleLabel('Choices'),
				tabbers: _List_Nil,
				view: {
					attributes: _List_Nil,
					contents: function (_v36) {
						return $elm$core$List$concat(
							_List_fromArray(
								[
									_List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													function () {
													var _v37 = part.type_.name;
													if (_v37 === 'm_n_2') {
														return _Utils_ap(
															markingMethod_field.view,
															_Utils_ap(
																function () {
																	switch (markingMethod) {
																		case 'sum ticked cells':
																			return _List_fromArray(
																				[
																					ui.help_block(
																					_List_fromArray(
																						[
																							$elm$html$Html$text('For each choice, specify the number of marks to add or subtract when the student picks it.')
																						]))
																				]);
																		case 'score per matched cell':
																			return _List_fromArray(
																				[
																					ui.help_block(
																					_List_fromArray(
																						[
																							$elm$html$Html$text('For each choice, write 1 in the marks field if the student should tick it, or 0 if they should leave it unticked.')
																						]))
																				]);
																		default:
																			return _List_Nil;
																	}
																}(),
																A2(
																	$author$project$Ui$visibleIf,
																	needsMaxMarks && (!pfloat('maxMarks')),
																	_List_fromArray(
																		[
																			A2(
																			ui.alert,
																			'warning',
																			_List_fromArray(
																				[
																					$elm$html$Html$text('You must set a '),
																					A2(
																					$elm$html$Html$map,
																					$author$project$QuestionEditor$UpdateTab,
																					A3($author$project$Tabber$tab_link, part_tabber_name, 'marking-settings', 'maximum number of marks')),
																					$elm$html$Html$text(' in order to use this marking method.')
																				]))
																		]))));
													} else {
														return _List_Nil;
													}
												}(),
													customChoices_field.view,
													A2($author$project$Ui$visibleIf, customChoices, choices_field.view),
													shuffleChoices_field.view
												])))
									]),
									A2(
									$author$project$Ui$visibleIf,
									!customChoices,
									_Utils_ap(
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$h4,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Choices')
															]))
													]),
													A2(
													$elm$core$List$indexedMap,
													F2(
														function (i, choice_row) {
															return A2(
																$elm$html$Html$fieldset,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('choice')
																	]),
																$elm$core$List$concat(
																	_List_fromArray(
																		[
																			_List_fromArray(
																			[
																				A2(
																				$elm$html$Html$legend,
																				_List_Nil,
																				_List_fromArray(
																					[
																						$elm$html$Html$text(
																						'Choice ' + $author$project$Util$fi(i))
																					]))
																			]),
																			choice_row.content_field.view,
																			_List_fromArray(
																			[
																				A3(
																				ui.button,
																				'danger',
																				_List_fromArray(
																					[
																						$elm$html$Html$Events$onClick(
																						remove_choice(i))
																					]),
																				_List_fromArray(
																					[
																						ui.icon('remove'),
																						$elm$html$Html$text('Delete this choice')
																					]))
																			]),
																			A2($author$project$Ui$visibleIf, !customMCQMarking, choice_row.marks_field.view),
																			choice_row.distractor_field.view
																		])));
														}),
													choice_fields)
												])),
										_List_fromArray(
											[
												A3(
												ui.button,
												'primary',
												_List_fromArray(
													[
														$elm$html$Html$Events$onClick(
														set_choices(
															_Utils_ap(
																choices,
																_List_fromArray(
																	['']))))
													]),
												_List_fromArray(
													[
														ui.icon('add'),
														$elm$html$Html$text('Add a choice')
													]))
											])))
								]));
					},
					fields: _Utils_ap(
						_List_fromArray(
							[markingMethod_field, customChoices_field, choices_field, shuffleChoices_field]),
						A2(
							$elm$core$List$concatMap,
							function (row) {
								return _List_fromArray(
									[row.content_field, row.marks_field, row.distractor_field]);
							},
							choice_fields))
				}
			};
		}();
		var cfield = function (k) {
			return A2($author$project$Settings$atField, k, part.computed);
		};
		var marking_settings_tab = {
			icon: $elm$core$Maybe$Just('pencil'),
			id: 'marking-settings',
			label: $author$project$Tabber$SimpleLabel('Marking settings'),
			tabbers: _List_Nil,
			view: function () {
				var _v26 = part.type_.name;
				switch (_v26) {
					case 'jme':
						var showPreview_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('student answer preview'),
								id: 'showPreview',
								label: 'Show preview of student\u0027s answer?'
							},
							$author$project$QuestionEditor$boolean_property);
						var notation_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('notation'),
								id: 'notation',
								label: 'Notation'
							},
							$author$project$QuestionEditor$select_property(notation_options));
						var caseSensitive_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('case-sensitivity'),
								id: 'caseSensitive',
								label: 'Expression is case-sensitive?'
							},
							$author$project$QuestionEditor$boolean_property);
						var answer_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('correct answer'),
								id: 'answer',
								label: 'Correct answer'
							},
							$author$project$QuestionEditor$jme_property(
								{
									notation: pstring('notation')
								}));
						var answerSimplification_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('answer simplification rules'),
								id: 'answerSimplification',
								label: 'Answer simplification rules'
							},
							$author$project$QuestionEditor$text_property);
						return {
							attributes: _List_Nil,
							contents: function (_v27) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													marks_field.view,
													answer_field.view,
													A2(
													$author$project$Ui$visibleIf,
													$author$project$Settings$getters.bool(
														cfield('is_equation')),
													_List_fromArray(
														[
															A2(
															$elm$html$Html$div,
															_List_fromArray(
																[
																	$elm$html$Html$Attributes$class('alert warning')
																]),
															_List_fromArray(
																[
																	A2(ui.helplink, 'marking-an-equation', 'marking an equation'),
																	$elm$html$Html$text('The correct answer is an equation. Use the '),
																	A2(
																	$elm$html$Html$map,
																	$author$project$QuestionEditor$UpdateTab,
																	A3($author$project$Tabber$tab_link, part_tabber_name, 'checking-accuracy', 'accuracy tab')),
																	$elm$html$Html$text(' to generate variable values satisfying this equation so it can be marked accurately.')
																]))
														])),
													notation_field.view
												]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Advanced settings')
															]))
													]),
													answerSimplification_field.view,
													showPreview_field.view,
													caseSensitive_field.view
												])))
									]);
							},
							fields: _List_fromArray(
								[marks_field, answer_field, notation_field, showCorrectAnswer_field, showFeedbackIcon_field, answerSimplification_field, showPreview_field, caseSensitive_field])
						};
					case 'numberentry':
						var showFractionHint_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('the fraction input hint'),
								id: 'showFractionHint',
								label: 'Show fraction input hint?'
							},
							$author$project$QuestionEditor$boolean_property);
						var precisionType_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('precision restriction'),
								id: 'precisionType',
								label: 'Precision restriction'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('none', 'None'),
										_Utils_Tuple2('dp', 'Decimal places'),
										_Utils_Tuple2('sigfig', 'Significant figures')
									])));
						var notationStyles_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('allowed notation styles'),
								id: 'notationStyles',
								label: 'Allowed notation'
							},
							$author$project$QuestionEditor$multi_select_property($author$project$QuestionEditor$numberNotationStyles));
						var mustBeReduced_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('reduced fractions'),
								id: 'mustBeReduced',
								label: 'Must the fraction be reduced?'
							},
							$author$project$QuestionEditor$boolean_property);
						var mustBeReducedPC_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('reduced fraction'),
								id: 'mustBeReducedPC',
								label: 'Partial credit for unreduced fraction'
							},
							$author$project$QuestionEditor$boolean_property);
						var mustBeReduced = pbool('mustBeReduced');
						var minValue_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('minimum accepted value'),
								id: 'minValue',
								label: 'Minimum accepted value'
							},
							$author$project$QuestionEditor$text_property);
						var maxValue_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('maximum accepted value'),
								id: 'maxValue',
								label: 'Maximum accepted value'
							},
							$author$project$QuestionEditor$text_property);
						var fractionPossible = !A2(
							$elm$core$List$member,
							precisionType,
							_List_fromArray(
								['dp', 'sigfig']));
						var displayAnswer_field = function () {
							var hint = A2(
								$author$project$Ui$visibleIf,
								pstring('displayAnswer') === '',
								_List_fromArray(
									[
										ui.help_block(
										_List_fromArray(
											[
												$elm$html$Html$text('(The midpoint of the minimum and maximum accepted values)')
											]))
									]));
							var f = A2(
								part_field,
								{
									help: $elm$core$Maybe$Just('display answer'),
									id: 'displayAnswer',
									label: 'Display answer'
								},
								$author$project$QuestionEditor$text_property);
							return _Utils_update(
								f,
								{
									view: _Utils_ap(f.view, hint)
								});
						}();
						var correctAnswerStyle_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('correct answer style'),
								id: 'correctAnswerStyle',
								label: 'Correct answer style'
							},
							$author$project$QuestionEditor$select_property(
								A2(
									$elm$core$List$map,
									function (s) {
										return _Utils_Tuple2(s.value, s.label);
									},
									$author$project$QuestionEditor$numberNotationStyles)));
						var correctAnswerFraction_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('displaying the correct answer as a fraction'),
								id: 'correctAnswerFraction',
								label: 'Display the correct answer as a fraction?'
							},
							$author$project$QuestionEditor$boolean_property);
						var allowFractions_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('allowing the student to enter a fraction'),
								id: 'allowFractions',
								label: 'Allow the student to enter a fraction?'
							},
							$author$project$QuestionEditor$boolean_property);
						var allowFractions = pbool('allowFractions');
						return {
							attributes: _List_Nil,
							contents: function (_v28) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[marks_field.view, minValue_field.view, maxValue_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Advanced settings')
															]))
													]),
													displayAnswer_field.view,
													precisionType_field.view,
													A2($author$project$Ui$visibleIf, fractionPossible, allowFractions_field.view),
													A2(
													$author$project$Ui$visibleIf,
													fractionPossible && allowFractions,
													$elm$core$List$concat(
														_List_fromArray(
															[
																mustBeReduced_field.view,
																showFractionHint_field.view,
																A2($author$project$Ui$visibleIf, mustBeReduced, mustBeReducedPC_field.view),
																correctAnswerFraction_field.view
															]))),
													A2(
													$author$project$Ui$visibleIf,
													precisionType !== 'none',
													$elm$core$List$concat(
														_List_fromArray(
															[precision_field.view, strictPrecision_field.view, showPrecisionHint_field.view, precisionPartialCredit_field.view, precisionMessage_field.view])))
												]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Notation styles')
															]))
													]),
													notationStyles_field.view,
													correctAnswerStyle_field.view
												])))
									]);
							},
							fields: _List_fromArray(
								[marks_field, minValue_field, maxValue_field, showCorrectAnswer_field, showFeedbackIcon_field, displayAnswer_field, precisionType_field, allowFractions_field, mustBeReduced_field, showFractionHint_field, mustBeReducedPC_field, correctAnswerFraction_field, precision_field, strictPrecision_field, showPrecisionHint_field, precisionPartialCredit_field, precisionMessage_field, notationStyles_field, correctAnswerStyle_field])
						};
					case '1_n_2':
						var showBlankOption_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('blank choice'),
								id: 'showBlankOption',
								label: 'Show a blank choice?'
							},
							$author$project$QuestionEditor$boolean_property);
						var interpretedAnswerForm_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('form of the interpreted answer'),
								id: 'interpretedAnswerForm',
								label: 'Form of the interpreted answer'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('list of list of boolean', '2D array of booleans'),
										_Utils_Tuple2('index of choice', 'Index of selected choice'),
										_Utils_Tuple2('text of choice', 'Text of selected choice')
									])));
						var displayType_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('selection type'),
								id: 'displayType',
								label: 'Selection type'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('radiogroup', 'Radio buttons'),
										_Utils_Tuple2('dropdownlist', 'Drop down list')
									])));
						var displayType = pstring('displayType');
						return {
							attributes: _List_Nil,
							contents: function (_v29) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCellAnswerState_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Advanced settings')
															]))
													]),
													displayType_field.view,
													A2($author$project$Ui$visibleIf, displayType === 'dropdownlist', showBlankOption_field.view),
													A2($author$project$Ui$visibleIf, displayType === 'radiogroup', displayColumns_field.view),
													customMCQMarking_field.view,
													A2($author$project$Ui$visibleIf, customMCQMarking, customMCQMatrix_field.view),
													interpretedAnswerForm_field.view
												])))
									]);
							},
							fields: _List_fromArray(
								[showCellAnswerState_field, showCorrectAnswer_field, showFeedbackIcon_field, displayType_field, displayColumns_field, customMCQMarking_field, customMCQMatrix_field, interpretedAnswerForm_field])
						};
					case 'm_n_2':
						var interpretedAnswerForm_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('form of the interpreted answer'),
								id: 'interpretedAnswerForm',
								label: 'Form of the interpreted answer'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('list of list of boolean', '2D array of booleans'),
										_Utils_Tuple2('list of boolean', 'List of booleans'),
										_Utils_Tuple2('indices of choices', 'Indices of selected choices'),
										_Utils_Tuple2('text of choices', 'Text of selected choices')
									])));
						return {
							attributes: _List_Nil,
							contents: function (_v30) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[minMarks_field.view, maxMarks_field.view, showCellAnswerState_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Advanced settings')
															]))
													]),
													displayColumns_field.view,
													minAnswers_field.view,
													maxAnswers_field.view,
													A2(
													$author$project$Ui$visibleIf,
													(!(!pfloat('minAnswers'))) || (!(!pfloat('maxAnswers'))),
													warningType_field.view),
													customMCQMarking_field.view,
													A2($author$project$Ui$visibleIf, customMCQMarking, customMCQMatrix_field.view),
													interpretedAnswerForm_field.view
												])))
									]);
							},
							fields: _List_fromArray(
								[minMarks_field, maxMarks_field, showCellAnswerState_field, showCorrectAnswer_field, showFeedbackIcon_field, displayColumns_field, minAnswers_field, maxAnswers_field, warningType_field, customMCQMarking_field, customMCQMatrix_field, interpretedAnswerForm_field])
						};
					case 'm_n_x':
						var layoutType_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('layout'),
								id: 'layoutType',
								label: 'Layout'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('all', 'Show all options'),
										_Utils_Tuple2('lowertriangle', 'Lower triangle'),
										_Utils_Tuple2('strictlowertriangle', 'Lower triangle (no diagonal)'),
										_Utils_Tuple2('uppertriangle', 'Upper triangle'),
										_Utils_Tuple2('strictuppertriangle', 'Upper triangle (no diagonal)'),
										_Utils_Tuple2('expression', 'Custom expression')
									])));
						var layoutType = pstring('layoutType');
						var layoutExpression_field = A2(
							part_field,
							{help: $elm$core$Maybe$Nothing, id: 'layoutExpression', label: 'Custom layout expression'},
							$author$project$QuestionEditor$text_property);
						var interpretedAnswerForm_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('form of the interpreted answer'),
								id: 'interpretedAnswerForm',
								label: 'Form of the interpreted answer'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('list of list of boolean', '2D array of booleans'),
										_Utils_Tuple2('indices of pairs', 'List of chosen pair indices'),
										_Utils_Tuple2('text of choices', 'Text of chosen pairs')
									])));
						var displayType_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('selection type'),
								id: 'displayType',
								label: 'Selection type'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('radiogroup', 'One from each row'),
										_Utils_Tuple2('checkbox', 'Checkboxes')
									])));
						var displayType = pstring('displayType');
						return {
							attributes: _List_Nil,
							contents: function (_v31) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[minMarks_field.view, maxMarks_field.view, showCellAnswerState_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Advanced settings')
															]))
													]),
													minAnswers_field.view,
													maxAnswers_field.view,
													A2(
													$author$project$Ui$visibleIf,
													(!(!pfloat('minAnswers'))) || (!(!pfloat('maxAnswers'))),
													warningType_field.view),
													displayType_field.view,
													layoutType_field.view,
													A2($author$project$Ui$visibleIf, layoutType === 'expression', layoutExpression_field.view),
													interpretedAnswerForm_field.view
												])))
									]);
							},
							fields: _List_fromArray(
								[minMarks_field, maxMarks_field, showCellAnswerState_field, showCorrectAnswer_field, showFeedbackIcon_field, minAnswers_field, maxAnswers_field, warningType_field, displayType_field, layoutType_field, layoutExpression_field, interpretedAnswerForm_field])
						};
					case 'gapfill':
						var sortAnswers_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('sorting answers'),
								id: 'sortAnswers',
								label: 'Sort student\u0027s answers before marking?'
							},
							$author$project$QuestionEditor$boolean_property);
						var inlineCorrectAnswer_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('showing expected answers inline'),
								id: 'inlineCorrectAnswer',
								label: 'Show expected answers inline?'
							},
							$author$project$QuestionEditor$boolean_property);
						var gap_types = $elm$core$Set$fromList(
							A2(
								$elm$core$List$map,
								function (g) {
									return g.type_.name;
								},
								gaps));
						var all_gaps_same_type = 1 >= $elm$core$Set$size(
							$elm$core$Set$fromList(
								A2(
									$elm$core$List$map,
									function (g) {
										return g.type_.name;
									},
									gaps)));
						return {
							attributes: _List_Nil,
							contents: function (_v32) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													A2($author$project$Ui$visibleIf, all_gaps_same_type, sortAnswers_field.view),
													inlineCorrectAnswer_field.view
												]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view])))
									]);
							},
							fields: _List_fromArray(
								[sortAnswers_field, inlineCorrectAnswer_field, showCorrectAnswer_field, showFeedbackIcon_field])
						};
					case 'matrix':
						var tolerance_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('margin of error'),
								id: 'tolerance',
								label: 'Margin of error allowed in each cell'
							},
							$author$project$QuestionEditor$text_property);
						var prefilledCells_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('pre-filled cells'),
								id: 'prefilledCells',
								label: 'Pre-filled cells'
							},
							$author$project$QuestionEditor$code_property);
						var precisionType_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('precision restriction'),
								id: 'precisionType',
								label: 'Precision restriction'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('none', 'None'),
										_Utils_Tuple2('dp', 'Decimal places'),
										_Utils_Tuple2('sigfig', 'Significant figures')
									])));
						var numRows_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('number of rows'),
								id: 'numRows',
								label: 'Number of rows'
							},
							$author$project$QuestionEditor$text_property);
						var numColumns_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('number of columns'),
								id: 'numColumns',
								label: 'Number of columns'
							},
							$author$project$QuestionEditor$text_property);
						var minRows_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('minimum number of rows'),
								id: 'minRows',
								label: 'Minimum number of rows'
							},
							$author$project$QuestionEditor$text_property);
						var minColumns_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('minimum number of columns'),
								id: 'minColumns',
								label: 'Minimum number of columns'
							},
							$author$project$QuestionEditor$text_property);
						var maxRows_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('maximum number of rows'),
								id: 'maxRows',
								label: 'Maximum number of rows'
							},
							$author$project$QuestionEditor$text_property);
						var maxColumns_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('maximum number of columns'),
								id: 'maxColumns',
								label: 'Maximum number of columns'
							},
							$author$project$QuestionEditor$text_property);
						var markPerCell_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('marks per correct cell'),
								id: 'markPerCell',
								label: 'Gain marks for each correct cell?'
							},
							$author$project$QuestionEditor$boolean_property);
						var gridlines_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('grid lines'),
								id: 'gridlines',
								label: 'Grid lines'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('none', 'None'),
										_Utils_Tuple2('afterFirstRow', 'After first row'),
										_Utils_Tuple2('beforeLastRow', 'Before last row'),
										_Utils_Tuple2('afterFirstColumn', 'After first column'),
										_Utils_Tuple2('beforeLastColumn', 'Before last column'),
										_Utils_Tuple2('custom', 'Custom expression')
									])));
						var gridlinesCustomRows_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('rows with lines'),
								id: 'gridlinesCustomRows',
								label: 'Rows with lines'
							},
							$author$project$QuestionEditor$code_property);
						var gridlinesCustomColumns_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('columns with lines'),
								id: 'gridlinesCustomColumns',
								label: 'Columns with lines'
							},
							$author$project$QuestionEditor$code_property);
						var gridlines = pstring('gridlines');
						var correctAnswer_field = A2(
							part_field,
							{help: $elm$core$Maybe$Nothing, id: 'correctAnswer', label: 'Correct answer'},
							$author$project$QuestionEditor$code_property);
						var allowResize_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('resizing the matrix'),
								id: 'allowResize',
								label: 'Allow student to change size of matrix?'
							},
							$author$project$QuestionEditor$boolean_property);
						var allowResize = pbool('allowResize');
						return {
							attributes: _List_Nil,
							contents: function (_v33) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[marks_field.view, correctAnswer_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Size of the matrix')
															]))
													]),
													numRows_field.view,
													numColumns_field.view,
													allowResize_field.view,
													A2(
													$author$project$Ui$visibleIf,
													allowResize,
													$elm$core$List$concat(
														_List_fromArray(
															[minRows_field.view, maxRows_field.view, minColumns_field.view, maxColumns_field.view])))
												]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Precision')
															]))
													]),
													tolerance_field.view,
													markPerCell_field.view,
													precisionType_field.view,
													A2(
													$author$project$Ui$visibleIf,
													precisionType !== 'none',
													$elm$core$List$concat(
														_List_fromArray(
															[precision_field.view, strictPrecision_field.view, precisionPartialCredit_field.view, precisionMessage_field.view])))
												]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Pre-filled cells')
															]))
													]),
													prefilledCells_field.view
												]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Grid lines')
															]))
													]),
													gridlines_field.view,
													A2(
													$author$project$Ui$visibleIf,
													gridlines === 'custom',
													$elm$core$List$concat(
														_List_fromArray(
															[gridlinesCustomRows_field.view, gridlinesCustomColumns_field.view])))
												])))
									]);
							},
							fields: _List_fromArray(
								[marks_field, correctAnswer_field, showCorrectAnswer_field, showFeedbackIcon_field, numRows_field, numColumns_field, allowResize_field, minRows_field, maxRows_field, minColumns_field, maxColumns_field, tolerance_field, markPerCell_field, precisionType_field, precision_field, strictPrecision_field, precisionPartialCredit_field, precisionMessage_field, prefilledCells_field, gridlines_field, gridlinesCustomRows_field, gridlinesCustomColumns_field])
						};
					case 'patternmatch':
						var showCorrectAnswer = pbool('showCorrectAnswer');
						var partialCredit_field = A2(
							part_field,
							{help: $elm$core$Maybe$Nothing, id: 'partialCredit', label: 'Partial credit for answer not matching case'},
							$author$project$QuestionEditor$percent_property);
						var matchMode_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('match test'),
								id: 'matchMode',
								label: 'Match test'
							},
							$author$project$QuestionEditor$select_property(
								_List_fromArray(
									[
										_Utils_Tuple2('regex', 'Regular expression'),
										_Utils_Tuple2('exact', 'Exact match')
									])));
						var matchMode = pstring('matchMode');
						var displayAnswer_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('display answer'),
								id: 'displayAnswer',
								label: 'Display answer'
							},
							$author$project$QuestionEditor$text_property);
						var caseSensitive_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('case sensitivity'),
								id: 'caseSensitive',
								label: 'Must the answer be in the correct case?'
							},
							$author$project$QuestionEditor$boolean_property);
						var answer_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('answer pattern'),
								id: 'answer',
								label: 'Answer pattern'
							},
							$author$project$QuestionEditor$text_property);
						var allowEmpty_field = A2(
							part_field,
							{
								help: $elm$core$Maybe$Just('empty answers'),
								id: 'allowEmpty',
								label: 'Allow the student to submit an empty answer?'
							},
							$author$project$QuestionEditor$boolean_property);
						return {
							attributes: _List_Nil,
							contents: function (_v34) {
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													marks_field.view,
													matchMode_field.view,
													answer_field.view,
													allowEmpty_field.view,
													A2($author$project$Ui$visibleIf, showCorrectAnswer && (matchMode === 'regex'), displayAnswer_field.view)
												]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[showCorrectAnswer_field.view, showFeedbackIcon_field.view]))),
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[
													_List_fromArray(
													[
														A2(
														$elm$html$Html$legend,
														_List_Nil,
														_List_fromArray(
															[
																$elm$html$Html$text('Advanced settings')
															]))
													]),
													caseSensitive_field.view,
													A2(
													$author$project$Ui$visibleIf,
													pbool('caseSensitive'),
													partialCredit_field.view)
												])))
									]);
							},
							fields: _List_fromArray(
								[marks_field, matchMode_field, answer_field, allowEmpty_field, displayAnswer_field, showCorrectAnswer_field, showFeedbackIcon_field, caseSensitive_field, partialCredit_field])
						};
					default:
						return {
							attributes: _List_Nil,
							contents: function (_v35) {
								return _List_Nil;
							},
							fields: _List_Nil
						};
				}
			}()
		};
		var type_tabs = function () {
			var _v16 = part.type_.name;
			switch (_v16) {
				case 'jme':
					var vsetRangeStart_field = A3(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Just('checking range start'),
							id: prefix_id('vsetRangeStart'),
							label: 'Checking range start',
							setter: pset,
							settings: A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('vsetRange'),
										$author$project$Settings$index(0)
									]),
								part.settings),
							settings_prefix: psettings_prefix
						},
						$author$project$QuestionEditor$text_property);
					var vsetRangePoints_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('checked points'),
							id: 'vsetRangePoints',
							label: 'Points to check'
						},
						$author$project$QuestionEditor$text_property);
					var vsetRangeEnd_field = A3(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Just('checking range end'),
							id: prefix_id('vsetRangeEnd'),
							label: 'Checking range end',
							setter: pset,
							settings: A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('vsetRange'),
										$author$project$Settings$index(1)
									]),
								part.settings),
							settings_prefix: psettings_prefix
						},
						$author$project$QuestionEditor$text_property);
					var singleLetterVariables_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('single letter variable names'),
							id: 'singleLetterVariables',
							label: 'Force single letter variable names?'
						},
						$author$project$QuestionEditor$boolean_property);
					var notation = pstring('notation');
					var notation_name = A2(
						$elm$core$Maybe$withDefault,
						notation,
						A2(
							$elm$core$Maybe$map,
							$elm$core$Tuple$second,
							$elm$core$List$head(
								A2(
									$elm$core$List$filter,
									A2(
										$elm$core$Basics$composeR,
										$elm$core$Tuple$first,
										$elm$core$Basics$eq(notation)),
									notation_options))));
					var mustMatchPattern_warningType_field = A3(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Just('pattern warning time'),
							id: prefix_id('mustmatchpattern-warningTime'),
							label: 'When to warn the student if their answer does not match the pattern',
							setter: pset,
							settings: A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('mustmatchpattern'),
										$author$project$Settings$field('warningTime')
									]),
								part.settings),
							settings_prefix: psettings_prefix
						},
						$author$project$QuestionEditor$select_property(
							_List_fromArray(
								[
									_Utils_Tuple2('submission', 'After submitting'),
									_Utils_Tuple2('input', 'While entering their answer'),
									_Utils_Tuple2('prevent', 'Prevent submission')
								])));
					var mustMatchPattern_partialCredit_field = A3(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Just('partial credit for not matching pattern'),
							id: prefix_id('mustmatchpattern-partialCredit'),
							label: 'Partial credit for not matching pattern',
							setter: pset,
							settings: A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('mustmatchpattern'),
										$author$project$Settings$field('partialCredit')
									]),
								part.settings),
							settings_prefix: psettings_prefix
						},
						$author$project$QuestionEditor$percent_property);
					var mustMatchPattern_message_field = A3(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Nothing,
							id: prefix_id('mustmatchpattern-message'),
							label: 'Warning message',
							setter: pset,
							settings: A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('mustmatchpattern'),
										$author$project$Settings$field('message')
									]),
								part.settings),
							settings_prefix: psettings_prefix
						},
						$author$project$QuestionEditor$content_property);
					var mustMatchPattern_field = A2(
						$author$project$QuestionEditor$map_property_field,
						function (v) {
							return _Utils_ap(
								v,
								A2(
									$author$project$Ui$visibleIf,
									notation !== 'standard',
									_List_fromArray(
										[
											A2(
											ui.alert,
											'warning',
											_List_fromArray(
												[
													$elm$html$Html$text('Write this pattern in the standard notation, not '),
													A2(
													$elm$html$Html$em,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text(notation_name)
														])),
													$elm$html$Html$text('.')
												]))
										])));
						},
						A3(
							$author$project$QuestionEditor$labelled_field,
							ui,
							{
								help: $elm$core$Maybe$Just('pattern restriction'),
								id: prefix_id('mustMatchPattern'),
								label: 'Pattern student\u0027s answer must match',
								setter: pset,
								settings: A2(
									$author$project$Settings$at,
									_List_fromArray(
										[
											$author$project$Settings$field('mustmatchpattern'),
											$author$project$Settings$field('pattern')
										]),
									part.settings),
								settings_prefix: psettings_prefix
							},
							$author$project$QuestionEditor$jme_property(
								{notation: 'pattern_matching'})));
					var mustMatchPattern = $author$project$Settings$getters.string(
						A2(
							$author$project$Settings$at,
							_List_fromArray(
								[
									$author$project$Settings$field('mustmatchpattern'),
									$author$project$Settings$field('pattern')
								]),
							part.settings));
					var implicitFunctionComposition_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('implicit function composition'),
							id: 'implicitFunctionComposition',
							label: 'Use implicit function composition?'
						},
						$author$project$QuestionEditor$boolean_property);
					var free_names = A3(
						$author$project$Settings$get,
						$elm$json$Json$Decode$list(
							A3(
								$elm$json$Json$Decode$map2,
								$elm$core$Tuple$pair,
								A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
								$elm$json$Json$Decode$maybe(
									A2($elm$json$Json$Decode$field, 'inferredType', $elm$json$Json$Decode$string)))),
						_List_Nil,
						cfield('findvars'));
					var value_generator_fields = A2(
						$elm$core$List$map,
						function (_v19) {
							var name = _v19.a;
							var minferredType = _v19.b;
							return A2(
								$author$project$QuestionEditor$map_property_field,
								function (v) {
									return _Utils_ap(
										v,
										function () {
											if (minferredType.$ === 'Nothing') {
												return _List_Nil;
											} else {
												var inferredType = minferredType.a;
												return _List_fromArray(
													[
														ui.help_block(
														_List_fromArray(
															[
																$elm$html$Html$text('(this might be a ' + (inferredType + ')'))
															]))
													]);
											}
										}());
								},
								A3(
									$author$project$QuestionEditor$labelled_field,
									ui,
									{
										help: $elm$core$Maybe$Nothing,
										id: prefix_id('value-generator-' + name),
										label: name,
										setter: pset,
										settings: A2(
											$author$project$Settings$at,
											_List_fromArray(
												[
													$author$project$Settings$field('valuegenerators'),
													$author$project$Settings$indexWhereName(name),
													$author$project$Settings$field('value')
												]),
											part.settings),
										settings_prefix: psettings_prefix
									},
									$author$project$QuestionEditor$text_property));
						},
						free_names);
					var failureRate_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('maximum number of failures'),
							id: 'failureRate',
							label: 'Maximum no. of failures'
						},
						$author$project$QuestionEditor$text_property);
					var checkingType_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('checking type'),
							id: 'checkingType',
							label: 'Checking type'
						},
						$author$project$QuestionEditor$select_property(
							_List_fromArray(
								[
									_Utils_Tuple2('absdiff', 'Absolute difference'),
									_Utils_Tuple2('reldiff', 'Relative difference'),
									_Utils_Tuple2('dp', 'Decimal points'),
									_Utils_Tuple2('sigfig', 'Significant figures')
								])));
					var checkingAccuracy_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('checking accuracy'),
							id: 'checkingAccuracy',
							label: 'Checking accuracy'
						},
						$author$project$QuestionEditor$text_property);
					var checkVariableNames_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('unexpected variable names'),
							id: 'checkVariableNames',
							label: 'Warn if student uses an unexpected variable name?'
						},
						$author$project$QuestionEditor$boolean_property);
					var capturedNames = A3(
						$author$project$Settings$get,
						$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
						_List_Nil,
						cfield('capturedNames'));
					var capturedNameOptions = A2(
						$elm$core$List$cons,
						_Utils_Tuple2('', 'Whole expression'),
						A2(
							$elm$core$List$map,
							function (n) {
								return _Utils_Tuple2(n, n);
							},
							capturedNames));
					var mustMatchPattern_nameToCompare_field = A3(
						$author$project$QuestionEditor$labelled_field,
						ui,
						{
							help: $elm$core$Maybe$Just('part of expression to mark'),
							id: prefix_id('mustmatchpattern-nameToCompare'),
							label: 'Part of expression to mark',
							setter: pset,
							settings: A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('mustmatchpattern'),
										$author$project$Settings$field('nameToCompare')
									]),
								part.settings),
							settings_prefix: psettings_prefix
						},
						$author$project$QuestionEditor$select_property(capturedNameOptions));
					var allowUnknownFunctions_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('unknown function names'),
							id: 'allowUnknownFunctions',
							label: 'Allow unknown function names?'
						},
						$author$project$QuestionEditor$boolean_property);
					return _List_fromArray(
						[
							{
							icon: $elm$core$Maybe$Just('restriction'),
							id: 'restrictions',
							label: $author$project$Tabber$SimpleLabel('Restrictions'),
							tabbers: _List_Nil,
							view: {
								attributes: _List_Nil,
								contents: function (_v17) {
									return _List_fromArray(
										[
											A2(
											$elm$html$Html$fieldset,
											_List_Nil,
											$elm$core$List$concat(
												_List_fromArray(
													[
														_List_fromArray(
														[
															A2(
															$elm$html$Html$legend,
															_List_Nil,
															_List_fromArray(
																[
																	$elm$html$Html$text('Pattern restriction')
																]))
														]),
														mustMatchPattern_field.view,
														(mustMatchPattern === '') ? _List_Nil : $elm$core$List$concat(
														_List_fromArray(
															[mustMatchPattern_nameToCompare_field.view, mustMatchPattern_partialCredit_field.view, mustMatchPattern_warningType_field.view, mustMatchPattern_message_field.view]))
													]))),
											A2(
											$elm$html$Html$fieldset,
											_List_Nil,
											$elm$core$List$concat(
												_List_fromArray(
													[
														_List_fromArray(
														[
															A2(
															$elm$html$Html$legend,
															_List_Nil,
															_List_fromArray(
																[
																	$elm$html$Html$text('Variables')
																]))
														]),
														checkVariableNames_field.view,
														singleLetterVariables_field.view,
														allowUnknownFunctions_field.view,
														implicitFunctionComposition_field.view
													])))
										]);
								},
								fields: _List_fromArray(
									[mustMatchPattern_field, mustMatchPattern_nameToCompare_field, mustMatchPattern_partialCredit_field, mustMatchPattern_warningType_field, checkVariableNames_field, singleLetterVariables_field, allowUnknownFunctions_field, implicitFunctionComposition_field])
							}
						},
							{
							icon: $elm$core$Maybe$Just('scale'),
							id: 'checking-accuracy',
							label: $author$project$Tabber$SimpleLabel('Checking accuracy'),
							tabbers: _List_Nil,
							view: {
								attributes: _List_Nil,
								contents: function (_v18) {
									return _List_fromArray(
										[
											A2(
											$elm$html$Html$fieldset,
											_List_Nil,
											$elm$core$List$concat(
												_List_fromArray(
													[
														_List_fromArray(
														[
															A2(
															$elm$html$Html$legend,
															_List_Nil,
															_List_fromArray(
																[
																	$elm$html$Html$text('Checking accuracy')
																])),
															ui.help_block(
															_List_fromArray(
																[
																	A2(ui.helplink, 'Checking accuracy', 'checking accuracy'),
																	$elm$html$Html$text('Define the range of points over which the student\u0027s answer will be compared with the correct answer, and the method used to compare them.')
																]))
														]),
														checkingType_field.view,
														checkingAccuracy_field.view,
														vsetRangePoints_field.view,
														failureRate_field.view,
														vsetRangeStart_field.view,
														vsetRangeEnd_field.view
													]))),
											A2(
											$elm$html$Html$fieldset,
											_List_Nil,
											$elm$core$List$concat(
												_List_fromArray(
													[
														_List_fromArray(
														[
															A2(
															$elm$html$Html$legend,
															_List_Nil,
															_List_fromArray(
																[
																	$elm$html$Html$text('Variable value generators')
																])),
															ui.help_block(
															_List_fromArray(
																[
																	A2(ui.helplink, 'variable-value-generators', 'variable value generators'),
																	$elm$html$Html$text('Give expressions which produce values for each of the variables in the expected answer. Leave blank to pick a random value from the range defined above, following the inferred type of the variable.')
																]))
														]),
														A2(
														$elm$core$List$concatMap,
														function ($) {
															return $.view;
														},
														value_generator_fields)
													])))
										]);
								},
								fields: _Utils_ap(
									_List_fromArray(
										[checkingType_field, checkingAccuracy_field, vsetRangePoints_field, failureRate_field, vsetRangeStart_field, vsetRangeEnd_field]),
									value_generator_fields)
							}
						}
						]);
				case '1_n_2':
					return _List_fromArray(
						[choices_tab]);
				case 'm_n_2':
					return _List_fromArray(
						[choices_tab]);
				case 'm_n_x':
					var shuffleChoices_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('shuffling choices'),
							id: 'shuffleChoices',
							label: 'Shuffle order of choices?'
						},
						$author$project$QuestionEditor$boolean_property);
					var shuffleAnswers_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('shuffling answers'),
							id: 'shuffleAnswers',
							label: 'Shuffle order of answers?'
						},
						$author$project$QuestionEditor$boolean_property);
					var settings_value = $author$project$Settings$getters.value(part.settings);
					var set_choices = A2(
						psetList,
						$elm$json$Json$Encode$string,
						pfield('choices'));
					var set_answers = A2(
						psetList,
						$elm$json$Json$Encode$string,
						pfield('answers'));
					var matrix = A3(
						$author$project$Settings$get,
						$elm$json$Json$Decode$list(
							$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
						_List_Nil,
						pfield('matrix'));
					var markingMethod_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('marking method'),
							id: 'markingMethod',
							label: 'Marking method'
						},
						$author$project$QuestionEditor$select_property(
							_List_fromArray(
								[
									_Utils_Tuple2('sum ticked cells', 'Sum ticked cells'),
									_Utils_Tuple2('score per matched cell', 'Score per matched cell'),
									_Utils_Tuple2('all-or-nothing', 'All-or-nothing')
								])));
					var markingMethod = pstring('markingMethod');
					var needsMaxMarks = (markingMethod === 'score per matched cell') || (markingMethod === 'all-or-nothing');
					var displayType = pstring('displayType');
					var customChoices_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('list of choices'),
							id: 'choices',
							label: 'List of choices'
						},
						$author$project$QuestionEditor$text_property);
					var customChoices = fieldIsString('choices');
					var customAnswers_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('list of answers'),
							id: 'answers',
							label: 'List of answers'
						},
						$author$project$QuestionEditor$text_property);
					var customAnswers = fieldIsString('answers');
					var choices_field = toggleExpressionField(
						{
							_default: A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil),
							field: 'choices',
							help: $elm$core$Maybe$Just('variable list of choices'),
							id: 'customChoices',
							label: 'Variable list of choices?'
						});
					var choicesHeader_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('text before choices'),
							id: 'choicesHeader',
							label: 'Text before choices'
						},
						$author$project$QuestionEditor$text_property);
					var choices = A3(
						$author$project$Settings$get,
						$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
						_List_Nil,
						pfield('choices'));
					var choices_rows = A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, choice) {
								return A3(
									$author$project$QuestionEditor$labelled_field,
									ui,
									{
										help: $elm$core$Maybe$Nothing,
										id: prefix_id(
											'choice-' + $author$project$Util$fi(i)),
										label: 'Content',
										setter: pset,
										settings: A2(
											$author$project$Settings$at,
											_List_fromArray(
												[
													$author$project$Settings$field('choices'),
													$author$project$Settings$index(i)
												]),
											part.settings),
										settings_prefix: psettings_prefix
									},
									$author$project$QuestionEditor$content_property);
							}),
						choices);
					var hasChoices = !_Utils_eq(choices, _List_Nil);
					var remove_answer = function (i) {
						return function (s) {
							return pset(
								_Utils_Tuple2(s, _List_Nil));
						}(
							A2(
								$elm$core$Result$withDefault,
								settings_value,
								A2(
									$elm$core$Result$map,
									A2(
										$elm$core$Basics$composeR,
										A2(
											$elm$core$Dict$insert,
											'choices',
											A2(
												$elm$json$Json$Encode$list,
												$elm$json$Json$Encode$string,
												A2($elm_community$list_extra$List$Extra$removeAt, i, choices))),
										A2(
											$elm$core$Basics$composeR,
											A2(
												$elm$core$Dict$insert,
												'matrix',
												A2(
													$elm$json$Json$Encode$list,
													$elm$json$Json$Encode$list($elm$json$Json$Encode$string),
													A2(
														$elm$core$List$map,
														$elm_community$list_extra$List$Extra$removeAt(i),
														matrix))),
											A2($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$core$Basics$identity))),
									A2(
										$elm$json$Json$Decode$decodeValue,
										$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
										settings_value))));
					};
					var remove_choice = function (i) {
						return function (s) {
							return pset(
								_Utils_Tuple2(s, _List_Nil));
						}(
							A2(
								$elm$core$Result$withDefault,
								settings_value,
								A2(
									$elm$core$Result$map,
									A2(
										$elm$core$Basics$composeR,
										A2(
											$elm$core$Dict$insert,
											'choices',
											A2(
												$elm$json$Json$Encode$list,
												$elm$json$Json$Encode$string,
												A2($elm_community$list_extra$List$Extra$removeAt, i, choices))),
										A2(
											$elm$core$Basics$composeR,
											A2(
												$elm$core$Dict$insert,
												'matrix',
												A2(
													$elm$json$Json$Encode$list,
													$elm$json$Json$Encode$list($elm$json$Json$Encode$string),
													A2($elm_community$list_extra$List$Extra$removeAt, i, matrix))),
											A2($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$core$Basics$identity))),
									A2(
										$elm$json$Json$Decode$decodeValue,
										$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
										settings_value))));
					};
					var answers_field = toggleExpressionField(
						{
							_default: A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, _List_Nil),
							field: 'answers',
							help: $elm$core$Maybe$Just('variable list of answers'),
							id: 'customAnswers',
							label: 'Variable list of answers?'
						});
					var answersHeader_field = A2(
						part_field,
						{
							help: $elm$core$Maybe$Just('text above answers'),
							id: 'answersHeader',
							label: 'Text above answers'
						},
						$author$project$QuestionEditor$text_property);
					var answers = A3(
						$author$project$Settings$get,
						$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
						_List_Nil,
						pfield('answers'));
					var answers_rows = A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, answer) {
								return A3(
									$author$project$QuestionEditor$labelled_field,
									ui,
									{
										help: $elm$core$Maybe$Nothing,
										id: prefix_id(
											'answer-' + $author$project$Util$fi(i)),
										label: 'Content',
										setter: pset,
										settings: A2(
											$author$project$Settings$at,
											_List_fromArray(
												[
													$author$project$Settings$field('answers'),
													$author$project$Settings$index(i)
												]),
											part.settings),
										settings_prefix: psettings_prefix
									},
									$author$project$QuestionEditor$content_property);
							}),
						answers);
					var hasAnswers = !_Utils_eq(answers, _List_Nil);
					var showMarkingMatrix = hasChoices && (hasAnswers && (!customMCQMarking));
					var matrix_fields = A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, choice) {
								return _Utils_Tuple2(
									choice,
									A2(
										$elm$core$List$indexedMap,
										F2(
											function (j, _v25) {
												return A3(
													$author$project$QuestionEditor$custom_text_property,
													_List_fromArray(
														[
															A2(
															$elm$html$Html$Attributes$attribute,
															'aria-labelledby',
															prefix_id(
																'mcq-matrix-answer-' + $author$project$Util$fi(j)) + (' ' + prefix_id(
																'mcq-matrix-choice-' + $author$project$Util$fi(i))))
														]),
													ui,
													{
														help: $elm$core$Maybe$Nothing,
														id: prefix_id(
															'matrix-' + ($author$project$Util$fi(i) + ('-' + $author$project$Util$fi(j)))),
														label: 'Choice ' + ($author$project$Util$fi(i) + (', answer ' + $author$project$Util$fi(j))),
														setter: pset,
														settings: A2(
															$author$project$Settings$at,
															_List_fromArray(
																[
																	$author$project$Settings$field('matrix'),
																	$author$project$Settings$index(i),
																	$author$project$Settings$index(j)
																]),
															part.settings),
														settings_prefix: psettings_prefix
													});
											}),
										answers));
							}),
						choices);
					return _List_fromArray(
						[
							{
							icon: $elm$core$Maybe$Just('list'),
							id: 'choices',
							label: $author$project$Tabber$SimpleLabel('Choices'),
							tabbers: _List_Nil,
							view: {
								attributes: _List_Nil,
								contents: function (_v21) {
									return $elm$core$List$concat(
										_List_fromArray(
											[
												_List_fromArray(
												[
													A2(
													$elm$html$Html$fieldset,
													_List_Nil,
													$elm$core$List$concat(
														_List_fromArray(
															[
																choices_field.view,
																A2($author$project$Ui$visibleIf, customChoices, customChoices_field.view),
																shuffleChoices_field.view,
																choicesHeader_field.view
															])))
												]),
												A2(
												$author$project$Ui$visibleIf,
												!customChoices,
												_Utils_ap(
													$elm$core$List$concat(
														_List_fromArray(
															[
																_List_fromArray(
																[
																	A2(
																	$elm$html$Html$h4,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Choices')
																		]))
																]),
																A2(
																$elm$core$List$indexedMap,
																F2(
																	function (i, choice_field) {
																		return A2(
																			$elm$html$Html$fieldset,
																			_List_fromArray(
																				[
																					$elm$html$Html$Attributes$class('choice')
																				]),
																			$elm$core$List$concat(
																				_List_fromArray(
																					[
																						_List_fromArray(
																						[
																							A2(
																							$elm$html$Html$legend,
																							_List_Nil,
																							_List_fromArray(
																								[
																									$elm$html$Html$text(
																									'Choice ' + $author$project$Util$fi(i))
																								]))
																						]),
																						choice_field.view,
																						_List_fromArray(
																						[
																							A3(
																							ui.button,
																							'danger',
																							_List_fromArray(
																								[
																									$elm$html$Html$Events$onClick(
																									remove_choice(i))
																								]),
																							_List_fromArray(
																								[
																									ui.icon('remove'),
																									$elm$html$Html$text('Delete this choice')
																								]))
																						])
																					])));
																	}),
																choices_rows)
															])),
													_List_fromArray(
														[
															A3(
															ui.button,
															'primary',
															_List_fromArray(
																[
																	$elm$html$Html$Events$onClick(
																	set_choices(
																		_Utils_ap(
																			choices,
																			_List_fromArray(
																				['']))))
																]),
															_List_fromArray(
																[
																	ui.icon('add'),
																	$elm$html$Html$text('Add a choice')
																]))
														])))
											]));
								},
								fields: _Utils_ap(
									_List_fromArray(
										[choices_field, customChoices_field, shuffleChoices_field, choicesHeader_field]),
									choices_rows)
							}
						},
							{
							icon: $elm$core$Maybe$Just('list'),
							id: 'answers',
							label: $author$project$Tabber$SimpleLabel('Answers'),
							tabbers: _List_Nil,
							view: {
								attributes: _List_Nil,
								contents: function (_v22) {
									return $elm$core$List$concat(
										_List_fromArray(
											[
												_List_fromArray(
												[
													A2(
													$elm$html$Html$fieldset,
													_List_Nil,
													$elm$core$List$concat(
														_List_fromArray(
															[
																answers_field.view,
																A2($author$project$Ui$visibleIf, customAnswers, customAnswers_field.view),
																shuffleAnswers_field.view,
																answersHeader_field.view
															])))
												]),
												A2(
												$author$project$Ui$visibleIf,
												!customAnswers,
												_Utils_ap(
													$elm$core$List$concat(
														_List_fromArray(
															[
																_List_fromArray(
																[
																	A2(
																	$elm$html$Html$h4,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Answers')
																		]))
																]),
																A2(
																$elm$core$List$indexedMap,
																F2(
																	function (i, answer_field) {
																		return A2(
																			$elm$html$Html$fieldset,
																			_List_fromArray(
																				[
																					$elm$html$Html$Attributes$class('answer')
																				]),
																			$elm$core$List$concat(
																				_List_fromArray(
																					[
																						_List_fromArray(
																						[
																							A2(
																							$elm$html$Html$legend,
																							_List_Nil,
																							_List_fromArray(
																								[
																									$elm$html$Html$text(
																									'Answer ' + $author$project$Util$fi(i))
																								]))
																						]),
																						answer_field.view,
																						_List_fromArray(
																						[
																							A3(
																							ui.button,
																							'danger',
																							_List_fromArray(
																								[
																									$elm$html$Html$Events$onClick(
																									remove_answer(i))
																								]),
																							_List_fromArray(
																								[
																									ui.icon('remove'),
																									$elm$html$Html$text('Delete this answer')
																								]))
																						])
																					])));
																	}),
																answers_rows)
															])),
													_List_fromArray(
														[
															A3(
															ui.button,
															'primary',
															_List_fromArray(
																[
																	$elm$html$Html$Events$onClick(
																	set_answers(
																		_Utils_ap(
																			answers,
																			_List_fromArray(
																				['']))))
																]),
															_List_fromArray(
																[
																	ui.icon('add'),
																	$elm$html$Html$text('Add a answer')
																]))
														])))
											]));
								},
								fields: _Utils_ap(
									_List_fromArray(
										[answers_field, customAnswers_field, shuffleAnswers_field, answersHeader_field]),
									answers_rows)
							}
						},
							{
							icon: $elm$core$Maybe$Just('grid'),
							id: 'marking-matrix',
							label: $author$project$Tabber$SimpleLabel('Marking matrix'),
							tabbers: _List_Nil,
							view: {
								attributes: _List_Nil,
								contents: function (_v23) {
									return $elm$core$List$concat(
										_List_fromArray(
											[
												_List_fromArray(
												[
													A2(
													$elm$html$Html$fieldset,
													_List_Nil,
													$elm$core$List$concat(
														_List_fromArray(
															[
																A2($author$project$Ui$visibleIf, displayType === 'checkbox', markingMethod_field.view),
																A2(
																$author$project$Ui$visibleIf,
																(displayType === 'checkbox') && (needsMaxMarks && (A2(
																	$elm$core$Maybe$withDefault,
																	0,
																	$elm$core$String$toFloat(
																		pstring('maxMarks'))) <= 0)),
																_List_fromArray(
																	[
																		A2(
																		ui.alert,
																		'warning',
																		_List_fromArray(
																			[
																				$elm$html$Html$text('You must set a '),
																				A2(
																				$elm$html$Html$map,
																				$author$project$QuestionEditor$UpdateTab,
																				A3($author$project$Tabber$tab_link, part_tabber_name, 'marking-settings', 'maximum number of marks')),
																				$elm$html$Html$text(' in order to use this marking method.')
																			]))
																	])),
																customMCQMarking_field.view,
																A2($author$project$Ui$visibleIf, customMCQMarking, customMCQMatrix_field.view)
															])))
												]),
												A2(
												$author$project$Ui$visibleIf,
												showMarkingMatrix,
												_List_fromArray(
													[
														A2(
														$elm$html$Html$fieldset,
														_List_Nil,
														_List_fromArray(
															[
																A2(
																$elm$html$Html$legend,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('Marking matrix')
																	])),
																((displayType === 'radiogroup') || (markingMethod === 'sum ticked cells')) ? ui.help_block(
																_List_fromArray(
																	[
																		$elm$html$Html$text('For each combination of answer and choice, specify the number of marks to add or subtract when the student picks it.')
																	])) : ui.help_block(
																_List_fromArray(
																	[
																		$elm$html$Html$text('For each combination of answer and choice, write 1 if the student should tick it, or 0 if they should leave it unticked.')
																	])),
																A2(
																$elm$html$Html$table,
																_List_Nil,
																$elm$core$List$concat(
																	_List_fromArray(
																		[
																			_List_fromArray(
																			[
																				A2(
																				$elm$html$Html$thead,
																				_List_Nil,
																				_List_fromArray(
																					[
																						A2(
																						$elm$html$Html$tr,
																						_List_Nil,
																						A2(
																							$elm$core$List$cons,
																							A2($elm$html$Html$td, _List_Nil, _List_Nil),
																							A2(
																								$elm$core$List$indexedMap,
																								F2(
																									function (i, answer) {
																										return A2(
																											$elm$html$Html$th,
																											_List_fromArray(
																												[
																													$elm$html$Html$Attributes$id(
																													prefix_id(
																														'mcq-matrix-answer-' + $author$project$Util$fi(i))),
																													$elm$html$Html$Attributes$scope('col')
																												]),
																											_List_fromArray(
																												[
																													$author$project$QuestionEditor$mathjax_span(answer)
																												]));
																									}),
																								answers)))
																					]))
																			]),
																			A2(
																			$elm$core$List$indexedMap,
																			F2(
																				function (i, _v24) {
																					var choice = _v24.a;
																					var answer_fields = _v24.b;
																					return A2(
																						$elm$html$Html$tr,
																						_List_Nil,
																						$elm$core$List$concat(
																							_List_fromArray(
																								[
																									_List_fromArray(
																									[
																										A2(
																										$elm$html$Html$th,
																										_List_fromArray(
																											[
																												$elm$html$Html$Attributes$id(
																												prefix_id(
																													'mcq-matrix-choice-' + $author$project$Util$fi(i))),
																												$elm$html$Html$Attributes$scope('row')
																											]),
																										_List_fromArray(
																											[
																												$author$project$QuestionEditor$mathjax_span(choice)
																											]))
																									]),
																									A2(
																									$elm$core$List$indexedMap,
																									F2(
																										function (j, field) {
																											return A2($elm$html$Html$td, _List_Nil, field.view);
																										}),
																									answer_fields)
																								])));
																				}),
																			matrix_fields)
																		])))
															]))
													]))
											]));
								},
								fields: _Utils_ap(
									_List_fromArray(
										[markingMethod_field, customMCQMarking_field, customMCQMatrix_field]),
									A2($elm$core$List$concatMap, $elm$core$Tuple$second, matrix_fields))
							}
						}
						]);
				default:
					return _List_Nil;
			}
		}();
		var alternative_feedback_tab = function () {
			var useAlternativeFeedback_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('using all alternative feedback'),
					id: 'useAlternativeFeedback',
					label: 'Show all feedback?'
				},
				$author$project$QuestionEditor$boolean_property);
			var alternativeFeedbackMessage_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('alternative feedback message'),
					id: 'alternativeFeedbackMessage',
					label: 'Message if this alternative is used'
				},
				$author$project$QuestionEditor$content_property);
			return {
				icon: $elm$core$Maybe$Just('feedback'),
				id: 'alternative-feedback-message',
				label: $author$project$Tabber$SimpleLabel('Feedback message'),
				tabbers: _List_Nil,
				view: {
					attributes: _List_Nil,
					contents: function (_v15) {
						return _List_fromArray(
							[
								A2(
								$elm$html$Html$fieldset,
								_List_Nil,
								$elm$core$List$concat(
									_List_fromArray(
										[useAlternativeFeedback_field.view, alternativeFeedbackMessage_field.view])))
							]);
					},
					fields: _List_fromArray(
						[useAlternativeFeedback_field, alternativeFeedbackMessage_field])
				}
			};
		}();
		var adaptive_marking_tab = function () {
			var variable_replacements = A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, v) {
						return _Utils_Tuple2(
							A2(
								$author$project$Settings$at,
								_List_fromArray(
									[
										$author$project$Settings$field('variableReplacements'),
										$author$project$Settings$index(i)
									]),
								part.settings),
							v);
					}),
				$author$project$Settings$getters.list(
					pfield('variableReplacements')));
			var variableReplacementStrategy_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('variable replacement strategy'),
					id: 'variableReplacementStrategy',
					label: 'Variable replacement strategy'
				},
				$author$project$QuestionEditor$select_property(
					_List_fromArray(
						[
							_Utils_Tuple2('originalfirst', 'Try without replacements first'),
							_Utils_Tuple2('alwaysreplace', 'Always replace variables')
						])));
			var set_variable_replacements = A3(
				$author$project$Settings$setList,
				pset,
				$elm$core$Basics$identity,
				pfield('variableReplacements'));
			var replaced_variables = A2(
				$elm$core$List$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Tuple$first,
					A2(
						$elm$core$Basics$composeR,
						$author$project$Settings$atField('variable'),
						$author$project$Settings$getters.string)),
				variable_replacements);
			var unreplaced_variables = $elm$core$List$sort(
				$elm$core$Set$toList(
					function (s) {
						return A2(
							$elm$core$Set$diff,
							$elm$core$Set$fromList(s),
							$elm$core$Set$fromList(replaced_variables));
					}(
						A2(
							$elm$core$List$map,
							A2($elm$core$Basics$composeR, $elm$core$Tuple$second, $author$project$QuestionEditor$name_of),
							all_variables))));
			var remove_variable_replacement = function (i) {
				return set_variable_replacements(
					A2(
						$elm_community$list_extra$List$Extra$removeAt,
						i,
						A2($elm$core$List$map, $elm$core$Tuple$second, variable_replacements)));
			};
			var recomputed_random_variables = A2(
				$elm$core$List$filter,
				$author$project$QuestionEditor$variable_is_random,
				A2(
					$elm$core$List$map,
					$elm$core$Tuple$second,
					$elm_community$list_extra$List$Extra$unique(
						A2(
							$elm$core$List$concatMap,
							variables.all_dependants_of,
							A2(
								$elm$core$List$map,
								$elm$core$Tuple$second,
								A2($elm$core$List$filterMap, variables.get, replaced_variables))))));
			var part_options = A2(
				$elm$core$List$map,
				function (_v14) {
					var ppath = _v14.a;
					var pp = _v14.b;
					return _Utils_Tuple2(
						$author$project$QuestionEditor$part_path_toString(ppath),
						_Utils_ap(
							A2(
								$elm$core$String$repeat,
								$elm$core$List$length(ppath) - 1,
								'\u00A0\u00A0'),
							A2($author$project$QuestionEditor$part_name, ppath, pp)));
				},
				A2(
					$elm$core$List$filter,
					function (_v13) {
						var ppath = _v13.a;
						var pp = _v13.b;
						var pkind = A2(
							$elm$core$Maybe$withDefault,
							$author$project$QuestionEditor$TopPart,
							A2(
								$elm$core$Maybe$map,
								$elm$core$Tuple$first,
								$author$project$QuestionEditor$bottom_index(ppath)));
						var pis_alternative = _Utils_eq(pkind, $author$project$QuestionEditor$Alternative);
						var is_prefix = A2($elm_community$list_extra$List$Extra$isPrefixOf, ppath, path);
						var has_marks = pp.type_.has_marks;
						return (!is_prefix) && (has_marks && (!pis_alternative));
					},
					all_parts));
			var variable_replacement_fields = A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, _v12) {
						var vrsettings = _v12.a;
						var v = _v12.b;
						var vr_prefix_id = function (id) {
							return prefix_id(
								'variable-replacement-' + ($author$project$Util$fi(i) + ('-' + id)));
						};
						var variable = $author$project$Settings$getters.string(
							A2($author$project$Settings$atField, 'variable', vrsettings));
						return {
							must_go_first_field: A2(
								$author$project$QuestionEditor$boolean_property,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: vr_prefix_id('must_go_first'),
									label: 'Must be answered?',
									setter: pset,
									settings: A2($author$project$Settings$atField, 'must_go_first', vrsettings),
									settings_prefix: psettings_prefix
								}),
							part_field: A3(
								$author$project$QuestionEditor$select_property,
								part_options,
								ui,
								{
									help: $elm$core$Maybe$Nothing,
									id: vr_prefix_id('part'),
									label: 'Answer to use',
									setter: pset,
									settings: A2($author$project$Settings$atField, 'part', vrsettings),
									settings_prefix: psettings_prefix
								}),
							variable: variable
						};
					}),
				variable_replacements);
			var can_make_variable_replacements = (!_Utils_eq(all_variables, _List_Nil)) && (!_Utils_eq(part_options, _List_Nil));
			var back_references = A2(
				$elm$core$List$filter,
				function (_v11) {
					var ppath = _v11.a;
					var pp = _v11.b;
					return A2(
						$elm$core$List$member,
						$elm$core$Maybe$Just(path_string),
						A3(
							$author$project$Settings$get,
							A2(
								$elm$json$Json$Decode$field,
								'variableReplacements',
								$elm$json$Json$Decode$list(
									$elm$json$Json$Decode$oneOf(
										_List_fromArray(
											[
												A2(
												$elm$json$Json$Decode$map,
												$elm$core$Maybe$Just,
												A2($elm$json$Json$Decode$field, 'part', $elm$json$Json$Decode$string)),
												$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
											])))),
							_List_Nil,
							pp.settings));
				},
				all_parts);
			var add_variable_replacement = function (name) {
				return set_variable_replacements(
					_Utils_ap(
						A2($elm$core$List$map, $elm$core$Tuple$second, variable_replacements),
						_List_fromArray(
							[
								$elm$json$Json$Encode$object(
								_List_fromArray(
									[
										_Utils_Tuple2(
										'variable',
										$elm$json$Json$Encode$string(name)),
										_Utils_Tuple2(
										'part',
										$elm$json$Json$Encode$string(
											A2(
												$elm$core$Maybe$withDefault,
												'',
												A2(
													$elm$core$Maybe$map,
													$elm$core$Tuple$first,
													$elm$core$List$head(part_options)))))
									]))
							])));
			};
			var adaptiveMarkingUseCondition_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('adaptive marking use condition'),
					id: 'adaptiveMarkingUseCondition',
					label: 'Condition for using this part\u0027s answer in adaptive marking'
				},
				$author$project$QuestionEditor$text_property);
			var adaptiveMarkingPenalty_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('adaptive marking penalty'),
					id: 'adaptiveMarkingPenalty',
					label: 'Penalty when adaptive marking is used'
				},
				$author$project$QuestionEditor$text_property);
			var adaptiveMarkingNotUsedMessage_field = A2(
				part_field,
				{
					help: $elm$core$Maybe$Just('adaptive marking use message'),
					id: 'adaptiveMarkingNotUsedMessage',
					label: 'Message when this part\u0027s answer is not used'
				},
				$author$project$QuestionEditor$content_property);
			return {
				icon: $elm$core$Maybe$Just('transfer'),
				id: 'adaptive-marking',
				label: $author$project$Tabber$SimpleLabel('Adaptive marking'),
				tabbers: _List_Nil,
				view: {
					attributes: _List_Nil,
					contents: function (_v9) {
						return $elm$core$List$concat(
							_List_fromArray(
								[
									_List_fromArray(
									[
										ui.help_block(
										_List_fromArray(
											[
												A2(ui.helplink, 'adaptive-marking', 'adaptive marking'),
												$elm$html$Html$text('To account for errors made by the student in earlier calculations, replace question variables with answers to earlier parts.')
											]))
									]),
									A2(
									$author$project$Ui$visibleIf,
									!can_make_variable_replacements,
									_List_fromArray(
										[
											A2(
											ui.alert,
											'warning',
											_List_fromArray(
												[
													$elm$html$Html$text('In order to create a variable replacement, you must define at least one variable and one other part.')
												]))
										])),
									A2(
									$author$project$Ui$visibleIf,
									!_Utils_eq(variable_replacements, _List_Nil),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$table,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('variable-replacements')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$thead,
													_List_Nil,
													_List_fromArray(
														[
															A2(
															$elm$html$Html$tr,
															_List_Nil,
															_List_fromArray(
																[
																	A2(
																	$elm$html$Html$th,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Variable')
																		])),
																	A2(
																	$elm$html$Html$th,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Answer to use')
																		])),
																	A2(
																	$elm$html$Html$th,
																	_List_Nil,
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Must be answered?')
																		])),
																	A2($elm$html$Html$td, _List_Nil, _List_Nil)
																]))
														])),
													A2(
													$elm$html$Html$tbody,
													_List_Nil,
													A2(
														$elm$core$List$indexedMap,
														F2(
															function (i, v) {
																return A2(
																	$elm$html$Html$tr,
																	_List_Nil,
																	_List_fromArray(
																		[
																			A2(
																			$elm$html$Html$td,
																			_List_fromArray(
																				[
																					$elm$html$Html$Attributes$class('monospace')
																				]),
																			_List_fromArray(
																				[
																					$elm$html$Html$text(v.variable)
																				])),
																			A2($elm$html$Html$td, _List_Nil, v.part_field.view),
																			A2($elm$html$Html$td, _List_Nil, v.must_go_first_field.view),
																			A2(
																			$elm$html$Html$td,
																			_List_Nil,
																			_List_fromArray(
																				[
																					A3(
																					ui.button,
																					'danger',
																					_List_fromArray(
																						[
																							$elm$html$Html$Events$onClick(
																							remove_variable_replacement(i)),
																							$author$project$Aria$label('Remove replacement of variable ' + v.variable)
																						]),
																					_List_fromArray(
																						[
																							ui.icon('remove')
																						]))
																				]))
																		]));
															}),
														variable_replacement_fields))
												]))
										])),
									A2(
									$author$project$Ui$visibleIf,
									!_Utils_eq(recomputed_random_variables, _List_Nil),
									_List_fromArray(
										[
											A2(
											ui.alert,
											'danger',
											_List_fromArray(
												[
													A2(
													$elm$html$Html$p,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('The variable replacements you\u0027ve chosen will cause the following variables to be regenerated each time the student submits an answer to this part:')
														])),
													A2(
													$elm$html$Html$ul,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('list-inline')
														]),
													A2(
														$elm$core$List$map,
														function (r) {
															return A2(
																$elm$html$Html$li,
																_List_Nil,
																_List_fromArray(
																	[
																		$author$project$QuestionEditor$variable_link(
																		$author$project$QuestionEditor$name_of(r))
																	]));
														},
														recomputed_random_variables)),
													A2(
													$elm$html$Html$p,
													_List_Nil,
													_List_fromArray(
														[
															$elm$html$Html$text('These variables have some random elements, which means they\u0027re not guaranteed to have the same value each time the student submits an answer. You should define new variables to store the random elements, so that they remain the same each time this part is marked.')
														])),
													A2(
													$elm$html$Html$p,
													_List_Nil,
													_List_fromArray(
														[
															A2(ui.labelled_helplink, 'adaptive-marking', 'More information about this problem')
														]))
												]))
										])),
									A2(
									$author$project$Ui$visibleIf,
									!_Utils_eq(unreplaced_variables, _List_Nil),
									A3(
										ui.dropdown,
										'add-variable-replacement',
										_List_fromArray(
											[
												ui.icon('add'),
												$elm$html$Html$text('Add a variable replacement')
											]),
										A2(
											$elm$core$List$map,
											function (name) {
												return A2(
													$elm$html$Html$li,
													_List_Nil,
													_List_fromArray(
														[
															A3(
															ui.button,
															'monospace',
															_List_fromArray(
																[
																	$elm$html$Html$Events$onClick(
																	add_variable_replacement(name)),
																	A2($elm$html$Html$Attributes$attribute, 'command', 'hide-popover'),
																	A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-variable-replacement-menu')
																]),
															_List_fromArray(
																[
																	$elm$html$Html$text(name)
																]))
														]));
											},
											unreplaced_variables))),
									_List_fromArray(
									[
										A2(
										$elm$html$Html$fieldset,
										_List_Nil,
										$elm$core$List$concat(
											_List_fromArray(
												[variableReplacementStrategy_field.view, adaptiveMarkingPenalty_field.view])))
									]),
									A2(
									$author$project$Ui$visibleIf,
									!_Utils_eq(back_references, _List_Nil),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$p,
											_List_Nil,
											_List_fromArray(
												[
													$elm$html$Html$text('The answer to this part is used to replace variables in the following other parts:')
												])),
											A2(
											$elm$html$Html$ul,
											_List_Nil,
											A2(
												$elm$core$List$map,
												function (_v10) {
													var ppath = _v10.a;
													var pp = _v10.b;
													return A2($author$project$QuestionEditor$part_link, ppath, pp);
												},
												back_references)),
											A2(
											$elm$html$Html$fieldset,
											_List_Nil,
											$elm$core$List$concat(
												_List_fromArray(
													[adaptiveMarkingUseCondition_field.view, adaptiveMarkingNotUsedMessage_field.view])))
										]))
								]));
					},
					fields: _Utils_ap(
						_List_fromArray(
							[variableReplacementStrategy_field, adaptiveMarkingPenalty_field, adaptiveMarkingUseCondition_field, adaptiveMarkingNotUsedMessage_field]),
						A2(
							$elm$core$List$concatMap,
							function (v) {
								return _List_fromArray(
									[v.part_field, v.must_go_first_field]);
							},
							variable_replacement_fields))
				}
			};
		}();
		var tabs = A2(
			$elm$core$List$map,
			$elm$core$Tuple$first,
			A2(
				$elm$core$List$filter,
				$elm$core$Tuple$second,
				_Utils_ap(
					_List_fromArray(
						[
							_Utils_Tuple2(prompt_tab, (!is_gap) && (!is_alternative)),
							_Utils_Tuple2(alternative_feedback_tab, is_alternative),
							_Utils_Tuple2(marking_settings_tab, part.type_.has_marking_settings)
						]),
					_Utils_ap(
						A2(
							$elm$core$List$map,
							function (p) {
								return _Utils_Tuple2(p, true);
							},
							type_tabs),
						_List_fromArray(
							[
								_Utils_Tuple2(marking_algorithm_tab, part.type_.has_marks),
								_Utils_Tuple2(testing_tab, part.type_.has_marks),
								_Utils_Tuple2(scripts_tab, true),
								_Utils_Tuple2(
								adaptive_marking_tab,
								(!is_alternative) && _Utils_eq(parts_mode, $author$project$QuestionEditor$AllPartsMode)),
								_Utils_Tuple2(
								next_parts_tab,
								is_top_level && _Utils_eq(parts_mode, $author$project$QuestionEditor$ExploreMode))
							])))));
		var part_tabber = $author$project$Tabber$Tabber(
			{allow_empty: false, name: part_tabber_name, reorderable: false, tabs: tabs});
		var pview = {
			attributes: _List_fromArray(
				[
					$elm$html$Html$Attributes$class('part')
				]),
			contents: function (_v8) {
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$header,
						_List_Nil,
						_List_fromArray(
							[
								A2($elm$html$Html$h3, _List_Nil, customName_field.view),
								A2(
								$elm$html$Html$small,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('muted')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(part.type_.nice_name)
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('part-controls')
									]),
								control_buttons)
							])),
						A2(view_tablist, part_tabber, _List_Nil),
						view_tabpanel(part_tabber)
					]);
			},
			fields: _List_fromArray(
				[customName_field])
		};
		return {
			icon: $elm$core$Maybe$Nothing,
			id: $author$project$QuestionEditor$part_tab_id(path),
			label: $author$project$Tabber$HtmlLabel(
				{
					button_attributes: _List_fromArray(
						[
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2('step', is_step),
									_Utils_Tuple2('indented', !is_top_level)
								]))
						]),
					button_contents: _List_fromArray(
						[
							$author$project$QuestionEditor$mathjax_span(
							A2($author$project$QuestionEditor$part_name, path, part)),
							$elm$html$Html$text(' '),
							A2(
							$elm$html$Html$small,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(part.type_.nice_name)
								]))
						]),
					extra_contents: _List_Nil,
					plain_text: A2($author$project$QuestionEditor$part_name, path, part)
				}),
			tabbers: _List_fromArray(
				[part_tabber]),
			view: pview
		};
	};
	var parts_tabber = $author$project$Tabber$Tabber(
		{
			allow_empty: true,
			name: 'parts',
			reorderable: true,
			tabs: A2($elm$core$List$map, part_tab, all_parts)
		});
	var advice_tab = function () {
		var advice_field = A2(
			question_field,
			{
				help: $elm$core$Maybe$Just('the question advice'),
				id: 'advice',
				label: 'Advice'
			},
			$author$project$QuestionEditor$content_property);
		return {
			attributes: _List_Nil,
			contents: function (_v7) {
				return _List_fromArray(
					[
						A2($elm$html$Html$fieldset, _List_Nil, advice_field.view)
					]);
			},
			fields: _List_fromArray(
				[advice_field])
		};
	}();
	var add_function = $author$project$QuestionEditor$UpdateQuestion($author$project$QuestionEditor$AddFunction);
	var functions_tab_view = {
		attributes: _List_fromArray(
			[
				$elm$html$Html$Attributes$class('tabbed-sidebar')
			]),
		contents: function (_v6) {
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$nav,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('functions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('Functions')
								])),
							A2(
							view_tablist,
							functions_tabber,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('vertical')
								])),
							A3(
							ui.button,
							'primary',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(add_function)
								]),
							_List_fromArray(
								[
									ui.icon('add'),
									$elm$html$Html$text('Add a function')
								]))
						])),
					view_tabpanel(functions_tabber)
				]);
		},
		fields: _List_Nil
	};
	var extensions_tabber = $author$project$Tabber$Tabber(
		{
			allow_empty: false,
			name: 'extensions',
			reorderable: false,
			tabs: _List_fromArray(
				[
					{
					icon: $elm$core$Maybe$Nothing,
					id: 'extensions',
					label: $author$project$Tabber$SimpleLabel('Extensions'),
					tabbers: _List_Nil,
					view: extensions_tab
				},
					{
					icon: $elm$core$Maybe$Nothing,
					id: 'constants',
					label: $author$project$Tabber$SimpleLabel('Constants'),
					tabbers: _List_Nil,
					view: constants_tab
				},
					{
					icon: $elm$core$Maybe$Nothing,
					id: 'rulesets',
					label: $author$project$Tabber$SimpleLabel('Rulesets'),
					tabbers: _List_Nil,
					view: rulesets_tab
				},
					{
					icon: $elm$core$Maybe$Nothing,
					id: 'functions',
					label: $author$project$Tabber$SimpleLabel('Functions'),
					tabbers: _List_fromArray(
						[functions_tabber]),
					view: functions_tab_view
				},
					{
					icon: $elm$core$Maybe$Nothing,
					id: 'preamble',
					label: $author$project$Tabber$SimpleLabel('Preamble'),
					tabbers: _List_Nil,
					view: preamble_tab
				}
				])
		});
	var extensions_scripts_tab = {
		attributes: _List_Nil,
		contents: function (_v5) {
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$nav,
					_List_Nil,
					_List_fromArray(
						[
							A2(view_tablist, extensions_tabber, _List_Nil)
						])),
					view_tabpanel(extensions_tabber)
				]);
		},
		fields: _List_Nil
	};
	var _v0 = A2(
		$elm$core$Maybe$withDefault,
		_Utils_Tuple2(_List_Nil, $author$project$QuestionEditor$TopPart),
		model.adding_part);
	var add_part_path = _v0.a;
	var add_part_kind = _v0.b;
	var add_part_modal = function () {
		var kind_label = $author$project$QuestionEditor$child_part_label(add_part_kind);
		return A3(
			$elm$html$Html$node,
			'dialog',
			$elm$core$List$concat(
				_List_fromArray(
					[
						_List_fromArray(
						[
							$elm$html$Html$Attributes$id('add-part'),
							A2($elm$html$Html$Attributes$attribute, 'closedby', 'any')
						]),
						function () {
						var _v2 = model.adding_part;
						if (_v2.$ === 'Just') {
							return _List_fromArray(
								[
									A2($elm$html$Html$Attributes$attribute, 'open', '')
								]);
						} else {
							return _List_Nil;
						}
					}()
					])),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$header,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_Nil,
							_List_fromArray(
								[
									icon('add'),
									$elm$html$Html$text(
									function () {
										switch (add_part_kind.$) {
											case 'TopPart':
												return 'Add a part';
											case 'Gap':
												return 'Add a gap';
											case 'Step':
												return 'Add a step';
											default:
												return 'Add an alternative';
										}
									}())
								])),
							A3(
							ui.button,
							'xs',
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-part'),
									A2($elm$html$Html$Attributes$attribute, 'command', 'close')
								]),
							_List_fromArray(
								[
									ui.icon('close'),
									$elm$html$Html$text('Cancel')
								]))
						])),
					ui.help_block(
					_List_fromArray(
						[
							$elm$html$Html$text('Choose a type for this new ' + (kind_label + '.'))
						])),
					A2(
					$elm$html$Html$form,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$ul,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('list-unstyled')
								]),
							A2(
								$elm$core$List$map,
								function (t) {
									return A2(
										$elm$html$Html$li,
										_List_Nil,
										_List_fromArray(
											[
												A3(
												ui.button,
												'primary',
												_List_fromArray(
													[
														$elm$html$Html$Events$onClick(
														$author$project$QuestionEditor$UpdateQuestion(
															A3(
																$author$project$QuestionEditor$AddPart,
																add_part_path,
																add_part_kind,
																A4(
																	$author$project$QuestionEditor$new_part,
																	model.default_settings,
																	t,
																	$elm$json$Json$Encode$object(_List_Nil),
																	$author$project$QuestionEditor$empty_part_container)))),
														A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-part'),
														A2($elm$html$Html$Attributes$attribute, 'command', 'close')
													]),
												_List_fromArray(
													[
														icon('add'),
														$elm$html$Html$text(t.nice_name)
													])),
												A2(
												$elm$html$Html$map,
												function (_v4) {
													return $author$project$QuestionEditor$NoOp;
												},
												ui.help_block(
													_List_fromArray(
														[
															A2(ui.helplink, t.help_url, t.nice_name),
															$elm$html$Html$text(t.description)
														])))
											]));
								},
								$author$project$QuestionEditor$part_types))
						]))
				]));
	}();
	var parts_tab = {
		attributes: _List_fromArray(
			[
				$elm$html$Html$Attributes$class('tabbed-sidebar')
			]),
		contents: function (_v1) {
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$nav,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('Parts')
								])),
							A2(
							view_tablist,
							parts_tabber,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('vertical')
								])),
							A3(
							ui.button,
							'primary',
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(
									A2($author$project$QuestionEditor$StartAddingPart, _List_Nil, $author$project$QuestionEditor$TopPart)),
									A2($elm$html$Html$Attributes$attribute, 'commandfor', 'add-part'),
									A2($elm$html$Html$Attributes$attribute, 'command', 'show-modal')
								]),
							_List_fromArray(
								[
									ui.icon('add'),
									$elm$html$Html$text('Add a part')
								])),
							add_part_modal
						])),
					view_tabpanel(parts_tabber)
				]);
		},
		fields: _List_Nil
	};
	return $author$project$Tabber$Tabber(
		{
			allow_empty: false,
			name: 'main',
			reorderable: false,
			tabs: _List_fromArray(
				[
					{
					icon: $elm$core$Maybe$Just('text'),
					id: 'statement',
					label: $author$project$Tabber$SimpleLabel('Statement'),
					tabbers: _List_Nil,
					view: statement_tab
				},
					{
					icon: $elm$core$Maybe$Just('list'),
					id: 'variables',
					label: $author$project$Tabber$SimpleLabel('Variables'),
					tabbers: _List_fromArray(
						[variables_tabber]),
					view: variables_tab
				},
					{
					icon: $elm$core$Maybe$Just('correct'),
					id: 'parts',
					label: $author$project$Tabber$SimpleLabel('Parts'),
					tabbers: _List_fromArray(
						[parts_tabber]),
					view: parts_tab
				},
					{
					icon: $elm$core$Maybe$Just('advice'),
					id: 'advice',
					label: $author$project$Tabber$SimpleLabel('Advice'),
					tabbers: _List_Nil,
					view: advice_tab
				},
					{
					icon: $elm$core$Maybe$Just('extension'),
					id: 'extensions',
					label: $author$project$Tabber$SimpleLabel('Extensions & scripts'),
					tabbers: _List_fromArray(
						[extensions_tabber]),
					view: extensions_scripts_tab
				},
					{
					icon: $elm$core$Maybe$Just('settings'),
					id: 'settings',
					label: $author$project$Tabber$SimpleLabel('Settings'),
					tabbers: _List_Nil,
					view: settings_tab
				}
				])
		});
};
var $elm$core$Dict$map = F2(
	function (func, dict) {
		if (dict.$ === 'RBEmpty_elm_builtin') {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				A2(func, key, value),
				A2($elm$core$Dict$map, func, left),
				A2($elm$core$Dict$map, func, right));
		}
	});
var $author$project$Settings$merge = F2(
	function (more, s) {
		var value = A2(
			$elm$core$Result$withDefault,
			$elm$core$Dict$empty,
			A2(
				$elm$json$Json$Decode$decodeValue,
				$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
				s.value));
		return _Utils_update(
			s,
			{
				value: A3(
					$elm$json$Json$Encode$dict,
					$elm$core$Basics$identity,
					$elm$core$Basics$identity,
					A2($elm$core$Dict$union, more, value))
			});
	});
var $author$project$QuestionEditor$nochange = function (model) {
	return _Utils_Tuple2(
		model,
		_Utils_Tuple2($author$project$History$NoChange, $elm$core$Platform$Cmd$none));
};
var $author$project$QuestionEditor$part_siblings = F3(
	function (kind, path, c) {
		if (!path.b) {
			return A2($author$project$QuestionEditor$part_getter, kind, c);
		} else {
			var _v1 = path.a;
			var k = _v1.a;
			var i = _v1.b;
			var rest = path.b;
			return A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2(
					$elm$core$Maybe$map,
					A2(
						$elm$core$Basics$composeR,
						function ($) {
							return $.children;
						},
						A2($author$project$QuestionEditor$part_siblings, kind, rest)),
					A2(
						$elm_community$list_extra$List$Extra$getAt,
						i,
						A2($author$project$QuestionEditor$part_getter, k, c))));
		}
	});
var $author$project$QuestionEditor$question_setting_computed = _List_fromArray(
	[
		_Utils_Tuple2(
		_List_fromArray(
			[
				$author$project$Settings$field('extensions')
			]),
		F3(
			function (_v0, q, v) {
				return $elm$core$Maybe$Just($author$project$QuestionEditor$variables_changed);
			})),
		_Utils_Tuple2(
		_List_fromArray(
			[
				$author$project$Settings$field('functions')
			]),
		F3(
			function (_v1, q, v) {
				return $elm$core$Maybe$Just($author$project$QuestionEditor$variables_changed);
			}))
	]);
var $author$project$Tabber$set_tab = F2(
	function (tabber, tab) {
		return $elm$core$Task$succeed(
			A2($author$project$Tabber$SetTab, tabber, tab));
	});
var $author$project$QuestionEditor$set_tab = F2(
	function (tabber_id, tab_id) {
		return A2(
			$elm$core$Task$perform,
			$author$project$QuestionEditor$UpdateTab,
			A2($author$project$Tabber$set_tab, tabber_id, tab_id));
	});
var $author$project$QuestionEditor$blank_note = {changed: true, settings: $author$project$Settings$empty};
var $author$project$QuestionEditor$update_marking_algorithm = F3(
	function (msg, path, part) {
		var path_string = $author$project$QuestionEditor$part_path_toString(path);
		var marking_algorithm = part.marking_algorithm;
		var _v0 = function () {
			switch (msg.$) {
				case 'ChangeMarkingAlgorithmNote':
					var i = msg.a;
					var _v2 = msg.b;
					var v = _v2.a;
					var at = _v2.b;
					var nnotes = A3(
						$elm_community$list_extra$List$Extra$updateAt,
						i,
						function (note) {
							return _Utils_update(
								note,
								{
									changed: true,
									settings: A3($author$project$Settings$setAt, at, v, note.settings)
								});
						},
						marking_algorithm.notes);
					return _Utils_Tuple2(
						_Utils_update(
							marking_algorithm,
							{notes: nnotes}),
						_Utils_Tuple2($author$project$History$SmallChange, $elm$core$Platform$Cmd$none));
				case 'AddMarkingAlgorithmNote':
					var set_tab_cmd = A2(
						$author$project$QuestionEditor$set_tab,
						path_string + '-marking-algorithm-notes',
						$author$project$Util$fi(
							$elm$core$List$length(marking_algorithm.notes)));
					return _Utils_Tuple2(
						_Utils_update(
							marking_algorithm,
							{
								notes: _Utils_ap(
									marking_algorithm.notes,
									_List_fromArray(
										[$author$project$QuestionEditor$blank_note]))
							}),
						_Utils_Tuple2($author$project$History$SmallChange, set_tab_cmd));
				default:
					var i = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							marking_algorithm,
							{
								notes: A2($elm_community$list_extra$List$Extra$removeAt, i, marking_algorithm.notes)
							}),
						_Utils_Tuple2($author$project$History$BigChange, $elm$core$Platform$Cmd$none));
			}
		}();
		var nalgo = _v0.a;
		var cmd = _v0.b;
		return _Utils_Tuple2(
			_Utils_update(
				part,
				{marking_algorithm: nalgo}),
			cmd);
	});
var $author$project$QuestionEditor$update_setting = F5(
	function (watchers, kind, _v0, path, a) {
		var v = _v0.a;
		var at = _v0.b;
		switch (kind.$) {
			case 'FinalSetting':
				var nsettings = A3($author$project$Settings$setAt, at, v, a.settings);
				var cmds = A2(
					$elm$core$List$filter,
					$elm$core$Basics$neq($elm$core$Platform$Cmd$none),
					A2(
						$elm$core$List$filterMap,
						function (_v3) {
							var f = _v3.b;
							return A3(f, path, a, v);
						},
						A2(
							$elm$core$List$filter,
							function (_v2) {
								var ats = _v2.a;
								return _Utils_eq(ats, at);
							},
							watchers)));
				return _Utils_Tuple2(
					_Utils_update(
						a,
						{settings: nsettings}),
					_Utils_Tuple2(
						$author$project$History$SmallChange,
						$elm$core$Platform$Cmd$batch(cmds)));
			case 'ComputedSetting':
				return $author$project$QuestionEditor$nochange(
					_Utils_update(
						a,
						{
							computed: A3($author$project$Settings$setAt, at, v, a.computed)
						}));
			default:
				var value = A2(
					$elm$core$Result$withDefault,
					'custom',
					A2($elm$json$Json$Decode$decodeValue, $elm$json$Json$Decode$string, v));
				var nv = function () {
					if (value === 'custom') {
						return $elm$json$Json$Encode$string('');
					} else {
						return v;
					}
				}();
				var _v4 = A5(
					$author$project$QuestionEditor$update_setting,
					watchers,
					$author$project$QuestionEditor$FinalSetting,
					_Utils_Tuple2(nv, at),
					path,
					a);
				var na = _v4.a;
				var cmd = _v4.b;
				var ncomputed = A3(
					$author$project$Settings$setAt,
					at,
					$elm$json$Json$Encode$bool(value === 'custom'),
					na.computed);
				return _Utils_Tuple2(
					_Utils_update(
						na,
						{computed: ncomputed}),
					cmd);
		}
	});
var $author$project$QuestionEditor$update_part = F4(
	function (question, msg, path, part) {
		switch (msg.$) {
			case 'ChangePartSetting':
				var kind = msg.a;
				var _v1 = msg.b;
				var v = _v1.a;
				var at = _v1.b;
				return A5(
					$author$project$QuestionEditor$update_setting,
					$author$project$QuestionEditor$part_setting_computed,
					kind,
					_Utils_Tuple2(v, at),
					path,
					part);
			case 'UpdateMarkingAlgorithm':
				var mmsg = msg.a;
				return A3($author$project$QuestionEditor$update_marking_algorithm, mmsg, path, part);
			default:
				var _v2 = question.instance;
				if (_v2.$ === 'Nothing') {
					return $author$project$QuestionEditor$nochange(part);
				} else {
					var instance = _v2.a;
					var answer = $author$project$Settings$getters.value(
						A2($author$project$Settings$atField, 'testing_answer', part.computed));
					var cmd = A3(
						$author$project$QuestionEditor$ask_numbas_about_part,
						path,
						'submit_answer',
						$elm$json$Json$Encode$object(
							_List_fromArray(
								[
									_Utils_Tuple2('answer', answer),
									_Utils_Tuple2(
									'path',
									$elm$json$Json$Encode$string(
										$author$project$QuestionEditor$part_path_toString(path))),
									_Utils_Tuple2('question', instance)
								])));
					return _Utils_Tuple2(
						part,
						_Utils_Tuple2($author$project$History$NoChange, cmd));
				}
		}
	});
var $author$project$QuestionEditor$m_updateAt = F2(
	function (i, fn) {
		return A2(
			$elm$core$Basics$composeR,
			$elm$core$List$indexedMap($elm$core$Tuple$pair),
			A2(
				$elm$core$List$foldl,
				F2(
					function (_v0, _v1) {
						var j = _v0.a;
						var a = _v0.b;
						var ol = _v1.a;
						var mm = _v1.b;
						if (_Utils_eq(j, i)) {
							var _v2 = fn(a);
							var na = _v2.a;
							var x = _v2.b;
							return _Utils_Tuple2(
								_Utils_ap(
									ol,
									_List_fromArray(
										[na])),
								x);
						} else {
							return _Utils_Tuple2(
								_Utils_ap(
									ol,
									_List_fromArray(
										[a])),
								mm);
						}
					}),
				$author$project$QuestionEditor$nochange(_List_Nil)));
	});
var $author$project$QuestionEditor$mapMonad = $elm$core$Tuple$mapFirst;
var $author$project$QuestionEditor$update_part_at = F3(
	function (path, fn, c) {
		if (!path.b) {
			return $author$project$QuestionEditor$nochange(c);
		} else {
			var _v1 = path.a;
			var kind = _v1.a;
			var i = _v1.b;
			var rest = path.b;
			var up = function (p) {
				if (!rest.b) {
					return fn(p);
				} else {
					return A2(
						$author$project$QuestionEditor$mapMonad,
						function (nchildren) {
							return _Utils_update(
								p,
								{children: nchildren});
						},
						A3($author$project$QuestionEditor$update_part_at, rest, fn, p.children));
				}
			};
			var parts = A2($author$project$QuestionEditor$part_getter, kind, c);
			return A2(
				$author$project$QuestionEditor$mapMonad,
				function (nparts) {
					return A3($author$project$QuestionEditor$set_parts, kind, nparts, c);
				},
				A3($author$project$QuestionEditor$m_updateAt, i, up, parts));
		}
	});
var $elm$json$Json$Decode$decodeString = _Json_runOnString;
var $author$project$QuestionEditor$update_variable = F3(
	function (msg, path, variable) {
		switch (msg.$) {
			case 'ChangeVariableSetting':
				var _v1 = msg.a;
				var v = _v1.a;
				var at = _v1.b;
				var nsettings = A3($author$project$Settings$setAt, at, v, variable.settings);
				var nvariable = _Utils_update(
					variable,
					{automatically_created: false, settings: nsettings});
				var cmds = A2(
					$elm$core$List$filter,
					$elm$core$Basics$neq($elm$core$Platform$Cmd$none),
					A2(
						$elm$core$List$filterMap,
						function (_v2) {
							var ats = _v2.a;
							var f = _v2.b;
							return _Utils_eq(
								A2($author$project$Settings$at, ats, $author$project$Settings$empty).at,
								at) ? A3(f, path, nvariable, v) : $elm$core$Maybe$Nothing;
						},
						$author$project$QuestionEditor$variable_setting_computed));
				return _Utils_Tuple2(
					nvariable,
					_Utils_Tuple2(
						$author$project$History$SmallChange,
						$elm$core$Platform$Cmd$batch(cmds)));
			case 'ChangeVariableTemplateSetting':
				var _v3 = msg.a;
				var v = _v3.a;
				var at = _v3.b;
				var ncomputed = A3($author$project$Settings$setAt, at, v, variable.computed);
				var cmds = _List_Nil;
				var cfield = function (k) {
					return A2($author$project$Settings$atField, k, ncomputed);
				};
				var cstring = A2($elm$core$Basics$composeR, cfield, $author$project$Settings$getters.string);
				var cfloat = A2(
					$elm$core$Basics$composeR,
					cstring,
					A2(
						$elm$core$Basics$composeR,
						$elm$core$String$toFloat,
						$elm$core$Maybe$withDefault(0)));
				var cvalue = A2($elm$core$Basics$composeR, cfield, $author$project$Settings$getters.value);
				var cmd = A3(
					$author$project$QuestionEditor$ask_numbas_about_variable,
					path,
					'variable_template_to_definition',
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'template',
								cvalue('template')),
								_Utils_Tuple2(
								'templateType',
								$author$project$Settings$getters.value(
									A2($author$project$Settings$atField, 'templateType', variable.settings)))
							])));
				var cbool = A2($elm$core$Basics$composeR, cfield, $author$project$Settings$getters.bool);
				return _Utils_Tuple2(
					_Utils_update(
						variable,
						{computed: ncomputed}),
					_Utils_Tuple2($author$project$History$SmallChange, cmd));
			case 'ChangeVariableComputed':
				var command = msg.a;
				var value = msg.b;
				switch (command) {
					case 'parse_templateType':
						return $author$project$QuestionEditor$nochange(
							_Utils_update(
								variable,
								{
									computed: A3($author$project$Settings$insert, 'template', value, variable.computed)
								}));
					case 'variable_template_to_definition':
						var rdefinition = A2(
							$elm$json$Json$Decode$decodeValue,
							A2($elm$json$Json$Decode$field, 'definition', $elm$json$Json$Decode$string),
							value);
						if (rdefinition.$ === 'Ok') {
							var definition = rdefinition.a;
							return $author$project$QuestionEditor$nochange(
								_Utils_update(
									variable,
									{
										settings: A3(
											$author$project$Settings$insert,
											'definition',
											$elm$json$Json$Encode$string(definition),
											variable.settings)
									}));
						} else {
							return $author$project$QuestionEditor$nochange(variable);
						}
					default:
						return $author$project$QuestionEditor$nochange(variable);
				}
			default:
				var at = _List_fromArray(
					[
						$author$project$Settings$field('template'),
						$author$project$Settings$field('json')
					]);
				var json = $author$project$Settings$getters.string(
					A2($author$project$Settings$at, at, variable.computed));
				var pretty_json = A2(
					$elm$core$Result$withDefault,
					json,
					A2(
						$elm$core$Result$map,
						$elm$json$Json$Encode$encode(4),
						A2($elm$json$Json$Decode$decodeString, $elm$json$Json$Decode$value, json)));
				var ncomputed = A3(
					$author$project$Settings$setAt,
					at,
					$elm$json$Json$Encode$string(pretty_json),
					variable.computed);
				return $author$project$QuestionEditor$nochange(
					_Utils_update(
						variable,
						{computed: ncomputed}));
		}
	});
var $author$project$QuestionEditor$update_variable_at = F3(
	function (_v0, fn, groups) {
		var gi = _v0.a;
		var vi = _v0.b;
		var do_group = function (group) {
			var _v1 = A3($author$project$QuestionEditor$m_updateAt, vi, fn, group.variables);
			var variables = _v1.a;
			var cmd = _v1.b;
			return _Utils_Tuple2(
				_Utils_update(
					group,
					{variables: variables}),
				cmd);
		};
		return A3($author$project$QuestionEditor$m_updateAt, gi, do_group, groups);
	});
var $author$project$QuestionEditor$update_question = F3(
	function (model, msg, question) {
		update_question:
		while (true) {
			switch (msg.$) {
				case 'ChangeQuestionSetting':
					if (msg.a.$ === 'ComputedSetting') {
						var _v1 = msg.a;
						var _v2 = msg.b;
						var value = _v2.a;
						var at = _v2.b;
						_v3$4:
						while (true) {
							if (at.b && (at.a.$ === 'Field')) {
								switch (at.a.a) {
									case 'findVariableReferences':
										var _v4 = A2($elm$json$Json$Decode$decodeValue, $author$project$QuestionEditor$decode_variable_references_result, value);
										if (_v4.$ === 'Err') {
											var err = _v4.a;
											return $author$project$QuestionEditor$nochange(question);
										} else {
											var refdata = _v4.a;
											var variables = $author$project$QuestionEditor$variable_manager(question.variable_groups);
											var undefined_variables = A2(
												$elm$core$List$map,
												function (name) {
													return function (v) {
														return _Utils_update(
															v,
															{
																settings: A3(
																	$author$project$Settings$setAt,
																	_List_fromArray(
																		[
																			$author$project$Settings$field('name')
																		]),
																	$elm$json$Json$Encode$string(name),
																	v.settings)
															});
													}(
														_Utils_update(
															$author$project$QuestionEditor$blank_variable,
															{automatically_created: true}));
												},
												A2(
													$elm$core$List$filter,
													function (name) {
														return _Utils_eq(
															variables.get(name),
															$elm$core$Maybe$Nothing);
													},
													refdata.undefined_variables));
											var referenced_variable_names = $elm$core$Set$fromList(
												A2(
													$elm$core$List$map,
													$elm$core$Tuple$first,
													A2(
														$elm$core$List$filter,
														A2(
															$elm$core$Basics$composeR,
															$elm$core$Tuple$second,
															$elm$core$Basics$neq(_List_Nil)),
														$elm$core$Dict$toList(refdata.references))));
											var remove_automatically_created_unreferenced_variables = function (variable_groups) {
												return A3(
													$elm_community$list_extra$List$Extra$updateAt,
													0,
													function (group) {
														var kept_variables = A2(
															$elm$core$List$filter,
															function (v) {
																return (!v.automatically_created) || A2(
																	$elm$core$List$any,
																	function (name) {
																		return A2($elm$core$Set$member, name, referenced_variable_names);
																	},
																	$author$project$QuestionEditor$variable_names(v));
															},
															group.variables);
														return _Utils_update(
															group,
															{variables: kept_variables});
													},
													variable_groups);
											};
											var field_dict = $author$project$Tabber$fields_dict(
												$author$project$QuestionEditor$main_tabber(model));
											var decode_variable_reference = A2(
												$elm$json$Json$Decode$andThen,
												function (address) {
													var s = $author$project$Settings$address_to_string(address);
													var mf = A2($elm$core$Dict$get, s, field_dict);
													if (mf.$ === 'Just') {
														var f = mf.a;
														return $elm$json$Json$Decode$succeed(
															_Utils_Tuple2(address, f));
													} else {
														return $elm$json$Json$Decode$fail(s);
													}
												},
												$author$project$Settings$decode_address);
											var references = A2(
												$elm$core$Dict$map,
												function (_v6) {
													return $elm$core$List$filterMap(
														A2(
															$elm$core$Basics$composeR,
															$elm$json$Json$Decode$decodeValue(decode_variable_reference),
															$elm$core$Result$toMaybe));
												},
												refdata.references);
											var set_references = function (variable_groups) {
												return $author$project$QuestionEditor$variable_manager(variable_groups).update(
													function (_v5) {
														var v = _v5.b;
														var refs = A2(
															$elm$core$Maybe$withDefault,
															_List_Nil,
															A2(
																$elm$core$Dict$get,
																$author$project$QuestionEditor$name_of(v),
																references));
														return _Utils_update(
															v,
															{references: refs});
													});
											};
											var add_undefined_variables = function (variable_groups) {
												return A3(
													$elm_community$list_extra$List$Extra$updateAt,
													0,
													function (group) {
														return _Utils_update(
															group,
															{
																variables: _Utils_ap(group.variables, undefined_variables)
															});
													},
													variable_groups);
											};
											var nvariable_groups = set_references(
												remove_automatically_created_unreferenced_variables(
													add_undefined_variables(question.variable_groups)));
											return $author$project$QuestionEditor$nochange(
												_Utils_update(
													question,
													{variable_groups: nvariable_groups}));
										}
									case 'generateVariables':
										var result = A2(
											$elm$json$Json$Decode$decodeValue,
											A2(
												$elm_community$json_extra$Json$Decode$Extra$andMap,
												A2($elm$json$Json$Decode$field, 'scope', $elm$json$Json$Decode$value),
												A2(
													$elm_community$json_extra$Json$Decode$Extra$andMap,
													A2(
														$elm$json$Json$Decode$field,
														'variables',
														$elm$json$Json$Decode$dict(
															$elm$json$Json$Decode$oneOf(
																_List_fromArray(
																	[
																		A2(
																		$elm$json$Json$Decode$map,
																		$elm$core$Maybe$Just,
																		A2(
																			$elm_community$json_extra$Json$Decode$Extra$andMap,
																			$elm$json$Json$Decode$dict($elm$json$Json$Decode$value),
																			A2(
																				$elm_community$json_extra$Json$Decode$Extra$andMap,
																				$elm$json$Json$Decode$oneOf(
																					_List_fromArray(
																						[
																							A2(
																							$elm$json$Json$Decode$andThen,
																							function (err) {
																								return _Utils_eq(err, _List_Nil) ? $elm$json$Json$Decode$fail('no errors') : $elm$json$Json$Decode$succeed(
																									$elm$core$Result$Err(err));
																							},
																							A2(
																								$elm$json$Json$Decode$field,
																								'errors',
																								$elm$json$Json$Decode$list($author$project$QuestionEditor$decode_variable_error))),
																							A2(
																							$elm$json$Json$Decode$map,
																							$elm$core$Result$Ok,
																							A2($elm$json$Json$Decode$field, 'value', $elm$json$Json$Decode$value))
																						])),
																				$elm$json$Json$Decode$succeed($author$project$QuestionEditor$VariableGenerationResult)))),
																		$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
																	])))),
													A2(
														$elm_community$json_extra$Json$Decode$Extra$andMap,
														A2($elm$json$Json$Decode$field, 'conditionSatisfied', $elm$json$Json$Decode$bool),
														$elm$json$Json$Decode$succeed($author$project$QuestionEditor$VariablesGenerationResult)))),
											value);
										var scope = $elm$core$Result$toMaybe(
											A2(
												$elm$core$Result$map,
												function ($) {
													return $.scope;
												},
												result));
										var nvariable_groups = A2(
											$elm$core$Result$withDefault,
											question.variable_groups,
											A2(
												$elm$core$Result$map,
												function (r) {
													return A2(
														$elm$core$List$indexedMap,
														F2(
															function (gi, group) {
																var nvariables = A2(
																	$elm$core$List$indexedMap,
																	F2(
																		function (vi, variable) {
																			var _v8 = A2(
																				$elm$core$Maybe$andThen,
																				$elm$core$Basics$identity,
																				A2(
																					$elm$core$Dict$get,
																					$author$project$QuestionEditor$name_of(variable),
																					r.variables));
																			if (_v8.$ === 'Just') {
																				var vvalue = _v8.a;
																				var ncomputed = A2($author$project$Settings$merge, vvalue.result, variable.computed);
																				return _Utils_update(
																					variable,
																					{
																						computed: ncomputed,
																						value: $elm$core$Maybe$Just(vvalue.value)
																					});
																			} else {
																				return variable;
																			}
																		}),
																	group.variables);
																return _Utils_update(
																	group,
																	{variables: nvariables});
															}),
														question.variable_groups);
												},
												result));
										return _Utils_Tuple2(
											_Utils_update(
												question,
												{scope: scope, variable_groups: nvariable_groups}),
											_Utils_Tuple2($author$project$History$NoChange, $author$project$QuestionEditor$question_changed));
									case 'generateQuestion':
										var instance = $elm$core$Result$toMaybe(
											A2(
												$elm$json$Json$Decode$decodeValue,
												A2($elm$json$Json$Decode$field, 'question', $elm$json$Json$Decode$value),
												value));
										var decode_generated_part_info = A2(
											$elm_community$json_extra$Json$Decode$Extra$andMap,
											A2($elm$json$Json$Decode$field, 'answer', $elm$json$Json$Decode$value),
											$elm$json$Json$Decode$succeed($author$project$QuestionEditor$GeneratedPartInfo));
										var part_infos = A2(
											$elm$core$List$filterMap,
											function (_v10) {
												var pathstr = _v10.a;
												var info = _v10.b;
												return A3(
													$elm$core$Maybe$map2,
													$elm$core$Tuple$pair,
													$author$project$QuestionEditor$parse_part_path(pathstr),
													$elm$core$Maybe$Just(info));
											},
											$elm$core$Dict$toList(
												A2(
													$elm$core$Result$withDefault,
													$elm$core$Dict$fromList(_List_Nil),
													A2(
														$elm$json$Json$Decode$decodeValue,
														A2(
															$elm$json$Json$Decode$field,
															'part_info',
															$elm$json$Json$Decode$dict(decode_generated_part_info)),
														value))));
										var apply_part_info = F2(
											function (info, part) {
												return $author$project$QuestionEditor$nochange(
													_Utils_update(
														part,
														{
															computed: A3(
																$author$project$Settings$setAt,
																_List_fromArray(
																	[
																		$author$project$Settings$field('expectedAnswer')
																	]),
																info.answer,
																part.computed)
														}));
											});
										var nparts = A3(
											$elm$core$List$foldl,
											F2(
												function (_v9, pc) {
													var path = _v9.a;
													var info = _v9.b;
													return A3(
														$author$project$QuestionEditor$update_part_at,
														path,
														apply_part_info(info),
														pc).a;
												}),
											question.parts,
											part_infos);
										return $author$project$QuestionEditor$nochange(
											_Utils_update(
												question,
												{instance: instance, parts: nparts}));
									case 'rulesets':
										var nq = _Utils_update(
											question,
											{
												computed: A3($author$project$Settings$setAt, at, value, question.computed)
											});
										var rulesets_dict = $elm$core$Dict$fromList(
											A2(
												$elm$core$List$filterMap,
												A2(
													$elm$core$Basics$composeR,
													$elm$json$Json$Decode$decodeValue(
														A3(
															$elm$json$Json$Decode$map2,
															$elm$core$Tuple$pair,
															A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
															A2(
																$elm$json$Json$Decode$map,
																$elm$core$String$split(','),
																A2($elm$json$Json$Decode$field, 'definition', $elm$json$Json$Decode$string)))),
													A2(
														$elm$core$Basics$composeR,
														$elm$core$Result$toMaybe,
														$elm$core$Maybe$map(
															function (_v11) {
																var name = _v11.a;
																var rules = _v11.b;
																return _Utils_Tuple2(
																	name,
																	A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, rules));
															}))),
												$author$project$Settings$getters.list(
													A2($author$project$Settings$atField, 'rulesets', nq.computed))));
										var rulesets_value = A3($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$core$Basics$identity, rulesets_dict);
										var $temp$model = model,
											$temp$msg = A2(
											$author$project$QuestionEditor$ChangeQuestionSetting,
											$author$project$QuestionEditor$FinalSetting,
											_Utils_Tuple2(
												rulesets_value,
												_List_fromArray(
													[
														$author$project$Settings$field('rulesets')
													]))),
											$temp$question = nq;
										model = $temp$model;
										msg = $temp$msg;
										question = $temp$question;
										continue update_question;
									default:
										break _v3$4;
								}
							} else {
								break _v3$4;
							}
						}
						return A5(
							$author$project$QuestionEditor$update_setting,
							$author$project$QuestionEditor$question_setting_computed,
							$author$project$QuestionEditor$ComputedSetting,
							_Utils_Tuple2(value, at),
							_Utils_Tuple0,
							question);
					} else {
						var kind = msg.a;
						var _v12 = msg.b;
						var v = _v12.a;
						var at = _v12.b;
						return A5(
							$author$project$QuestionEditor$update_setting,
							$author$project$QuestionEditor$question_setting_computed,
							kind,
							_Utils_Tuple2(v, at),
							_Utils_Tuple0,
							question);
					}
				case 'AddPart':
					var parent_path = msg.a;
					var kind = msg.b;
					var part = msg.c;
					var siblings = A3($author$project$QuestionEditor$part_siblings, kind, parent_path, question.parts);
					var index = $elm$core$List$length(siblings);
					var npath = _Utils_ap(
						parent_path,
						_List_fromArray(
							[
								_Utils_Tuple2(kind, index)
							]));
					var tab_id = $author$project$QuestionEditor$part_tab_id(npath);
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{
								parts: A4($author$project$QuestionEditor$add_part_at, parent_path, kind, part, question.parts)
							}),
						_Utils_Tuple2(
							$author$project$History$BigChange,
							A2($author$project$QuestionEditor$set_tab, 'parts', tab_id)));
				case 'UpdatePart':
					var path = msg.a;
					var pmsg = msg.b;
					var _v13 = A3(
						$author$project$QuestionEditor$update_part_at,
						path,
						A3($author$project$QuestionEditor$update_part, question, pmsg, path),
						question.parts);
					var parts = _v13.a;
					var cmd = _v13.b;
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{parts: parts}),
						cmd);
				case 'DeletePart':
					var path = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{
								parts: A2($author$project$QuestionEditor$delete_part_at, path, question.parts)
							}),
						$author$project$QuestionEditor$nocmd($author$project$History$BigChange));
				case 'AddVariableGroup':
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{
								variable_groups: A2(
									$elm$core$List$cons,
									{locked_name: false, name: '', variables: _List_Nil},
									question.variable_groups)
							}),
						$author$project$QuestionEditor$nocmd($author$project$History$BigChange));
				case 'SetVariableGroups':
					var groups = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{variable_groups: groups}),
						$author$project$QuestionEditor$nocmd($author$project$History$SmallChange));
				case 'SetVariableGroupName':
					var gi = msg.a;
					var name = msg.b;
					var ngroups = A3(
						$elm_community$list_extra$List$Extra$updateAt,
						gi,
						function (g) {
							return g.locked_name ? g : _Utils_update(
								g,
								{name: name});
						},
						question.variable_groups);
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{variable_groups: ngroups}),
						$author$project$QuestionEditor$nocmd($author$project$History$SmallChange));
				case 'AddVariable':
					var gi = msg.a;
					var vi = A2(
						$elm$core$Maybe$withDefault,
						0,
						A2(
							$elm$core$Maybe$map,
							A2(
								$elm$core$Basics$composeR,
								function ($) {
									return $.variables;
								},
								$elm$core$List$length),
							A2($elm_community$list_extra$List$Extra$getAt, gi, question.variable_groups)));
					var variable = _Utils_update(
						$author$project$QuestionEditor$blank_variable,
						{id: model.id_acc});
					var tab_id = $author$project$QuestionEditor$variable_tab_id(variable);
					var ngroups = A3(
						$elm_community$list_extra$List$Extra$updateAt,
						gi,
						function (g) {
							return _Utils_update(
								g,
								{
									variables: _Utils_ap(
										g.variables,
										_List_fromArray(
											[variable]))
								});
						},
						question.variable_groups);
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{variable_groups: ngroups}),
						_Utils_Tuple2(
							$author$project$History$BigChange,
							$elm$core$Platform$Cmd$batch(
								_List_fromArray(
									[
										$author$project$QuestionEditor$variables_changed,
										A2($author$project$QuestionEditor$set_tab, 'variables', tab_id)
									]))));
				case 'DeleteVariable':
					var path = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{
								variable_groups: A2($author$project$QuestionEditor$delete_variable_at, path, question.variable_groups)
							}),
						_Utils_Tuple2($author$project$History$BigChange, $author$project$QuestionEditor$variables_changed));
				case 'UpdateVariable':
					var path = msg.a;
					var vmsg = msg.b;
					var _v14 = A3(
						$author$project$QuestionEditor$update_variable_at,
						path,
						A2(
							$elm$core$Basics$composeR,
							A2($author$project$QuestionEditor$update_variable, vmsg, path),
							$elm$core$Tuple$mapFirst(
								function (v) {
									return _Utils_update(
										v,
										{automatically_created: false});
								})),
						question.variable_groups);
					var variable_groups = _v14.a;
					var _v15 = _v14.b;
					var change = _v15.a;
					var cmd = _v15.b;
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{variable_groups: variable_groups}),
						_Utils_Tuple2(
							change,
							$elm$core$Platform$Cmd$batch(
								_List_fromArray(
									[cmd, $author$project$QuestionEditor$variables_changed]))));
				case 'LockVariable':
					var path = msg.a;
					var locked = msg.b;
					var variables = $author$project$QuestionEditor$variable_manager(question.variable_groups);
					var _v16 = variables.at_path(path);
					if (_v16.$ === 'Nothing') {
						return $author$project$QuestionEditor$nochange(question);
					} else {
						var variable = _v16.a;
						var dependants = variables.all_dependants_of(variable);
						var dependant_paths = A2($elm$core$List$map, $elm$core$Tuple$first, dependants);
						var ngroups = A2(
							$elm$core$List$indexedMap,
							F2(
								function (gi, group) {
									var nvariables = A2(
										$elm$core$List$indexedMap,
										F2(
											function (vi, v) {
												return _Utils_update(
													v,
													{
														locked: (_Utils_eq(
															_Utils_Tuple2(gi, vi),
															path) || ((!locked) && A2(
															$elm$core$List$member,
															_Utils_Tuple2(gi, vi),
															dependant_paths))) ? locked : v.locked
													});
											}),
										group.variables);
									return _Utils_update(
										group,
										{variables: nvariables});
								}),
							question.variable_groups);
						return $author$project$QuestionEditor$nochange(
							_Utils_update(
								question,
								{variable_groups: ngroups}));
					}
				case 'RegenerateVariables':
					var variables = $author$project$QuestionEditor$variable_manager(question.variable_groups);
					var locked_variables = $elm$core$Dict$fromList(
						A2(
							$elm$core$List$filterMap,
							function (v) {
								return A2(
									$elm$core$Maybe$map,
									$elm$core$Tuple$pair(
										$author$project$Settings$getters.string(
											A2($author$project$Settings$atField, 'name', v.settings))),
									A2($elm$core$Maybe$andThen, $elm$core$Result$toMaybe, v.value));
							},
							A2(
								$elm$core$List$filter,
								variables.is_locked,
								A2($elm$core$List$map, $elm$core$Tuple$second, variables.all))));
					var cmd = $author$project$QuestionEditor$do_ask_numbas(
						{
							command: 'generateVariables',
							key: $elm$json$Json$Encode$string('question'),
							param: $elm$json$Json$Encode$object(
								_List_fromArray(
									[
										_Utils_Tuple2(
										'question',
										$author$project$QuestionEditor$encode_question(question)),
										_Utils_Tuple2(
										'locked_variables',
										A3($elm$json$Json$Encode$dict, $elm$core$Basics$identity, $elm$core$Basics$identity, locked_variables))
									]))
						});
					return _Utils_Tuple2(
						question,
						_Utils_Tuple2($author$project$History$NoChange, cmd));
				case 'FindVariableReferences':
					var _v17 = question.scope;
					if (_v17.$ === 'Nothing') {
						return $author$project$QuestionEditor$nochange(question);
					} else {
						var scope = _v17.a;
						var cmd = $author$project$QuestionEditor$do_ask_numbas(
							{
								command: 'findVariableReferences',
								key: $elm$json$Json$Encode$string('question'),
								param: $elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'question',
											$author$project$QuestionEditor$encode_question(question)),
											_Utils_Tuple2('scope', scope)
										]))
							});
						return _Utils_Tuple2(
							question,
							_Utils_Tuple2($author$project$History$NoChange, cmd));
					}
				case 'GenerateQuestion':
					var _v18 = question.scope;
					if (_v18.$ === 'Nothing') {
						return $author$project$QuestionEditor$nochange(question);
					} else {
						var scope = _v18.a;
						var cmd = $author$project$QuestionEditor$do_ask_numbas(
							{
								command: 'generateQuestion',
								key: $elm$json$Json$Encode$string('question'),
								param: $elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'question',
											$author$project$QuestionEditor$encode_question(question)),
											_Utils_Tuple2('scope', scope)
										]))
							});
						return _Utils_Tuple2(
							question,
							_Utils_Tuple2($author$project$History$NoChange, cmd));
					}
				case 'ShowVariable':
					var names = msg.a;
					var all_variables = $elm$core$Dict$fromList(
						A2(
							$elm$core$List$concatMap,
							function (g) {
								return A2(
									$elm$core$List$concatMap,
									function (v) {
										return A2(
											$elm$core$List$map,
											function (n) {
												return _Utils_Tuple2(n, v);
											},
											$author$project$QuestionEditor$variable_names(v));
									},
									g.variables);
							},
							question.variable_groups));
					var mvariable = $elm$core$List$head(
						A2(
							$elm$core$List$filterMap,
							function (name) {
								return A2($elm$core$Dict$get, name, all_variables);
							},
							names));
					if (mvariable.$ === 'Just') {
						var variable = mvariable.a;
						return _Utils_Tuple2(
							question,
							_Utils_Tuple2(
								$author$project$History$NoChange,
								$elm$core$Platform$Cmd$batch(
									_List_fromArray(
										[
											A2($author$project$QuestionEditor$set_tab, 'main', 'variables'),
											A2(
											$author$project$QuestionEditor$set_tab,
											'variables',
											$author$project$QuestionEditor$variable_tab_id(variable))
										]))));
					} else {
						return $author$project$QuestionEditor$nochange(question);
					}
				case 'ShowPart':
					var path = msg.a;
					var tab_id = $author$project$QuestionEditor$part_tab_id(path);
					return _Utils_Tuple2(
						question,
						_Utils_Tuple2(
							$author$project$History$NoChange,
							A2($author$project$QuestionEditor$set_tab, 'parts', tab_id)));
				case 'AddFunction':
					var functions = $author$project$Settings$getters.list(
						A2($author$project$Settings$atField, 'functions', question.settings));
					var nfunctions = _Utils_ap(
						functions,
						_List_fromArray(
							[$elm$json$Json$Encode$null]));
					var fi = $elm$core$List$length(functions);
					return _Utils_Tuple2(
						_Utils_update(
							question,
							{
								settings: A3(
									$author$project$Settings$setAt,
									_List_fromArray(
										[
											$author$project$Settings$field('functions')
										]),
									A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, nfunctions),
									question.settings)
							}),
						_Utils_Tuple2(
							$author$project$History$BigChange,
							A2(
								$author$project$QuestionEditor$set_tab,
								'functions',
								$author$project$QuestionEditor$function_tab_id(fi))));
				default:
					var ref = msg.a;
					var tab_changes = $author$project$QuestionEditor$go_to_reference(ref);
					return _Utils_Tuple2(
						question,
						_Utils_Tuple2(
							$author$project$History$NoChange,
							$elm$core$Platform$Cmd$batch(
								$elm$core$List$concat(
									_List_fromArray(
										[
											A2(
											$elm$core$List$map,
											function (_v20) {
												var name = _v20.a;
												var tab = _v20.b;
												return A2($author$project$QuestionEditor$set_tab, name, tab);
											},
											tab_changes),
											_List_fromArray(
											[
												$author$project$QuestionEditor$close_modal('field-search')
											])
										])))));
			}
		}
	});
var $author$project$QuestionEditor$variable_debouncer_config = {
	getDebouncer: function ($) {
		return $.generate_variables_debouncer;
	},
	mapMsg: $author$project$QuestionEditor$GenerateVariableDebouncer,
	setDebouncer: F2(
		function (d, m) {
			return _Utils_update(
				m,
				{generate_variables_debouncer: d});
		})
};
var $elm_community$json_extra$Json$Decode$Extra$when = F3(
	function (checkDecoder, check, passDecoder) {
		return A2(
			$elm$json$Json$Decode$andThen,
			function (checkVal) {
				return check(checkVal) ? passDecoder : $elm$json$Json$Decode$fail('Check failed with input');
			},
			checkDecoder);
	});
var $author$project$QuestionEditor$update_active = F2(
	function (msg, model) {
		switch (msg.$) {
			case 'UpdateQuestion':
				var qmsg = msg.a;
				var oq = model.history.current;
				var _v1 = A3($author$project$QuestionEditor$update_question, model, qmsg, oq);
				var nq = _v1.a;
				var _v2 = _v1.b;
				var mchange = _v2.a;
				var cmd = _v2.b;
				var change = function () {
					switch (mchange.$) {
						case 'NoChange':
							return $author$project$History$no_change;
						case 'SmallChange':
							return $author$project$History$small_change;
						default:
							return $author$project$History$big_change;
					}
				}();
				var changed_cmd = $elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[
							A2(
							$author$project$Util$delay,
							2000,
							$author$project$QuestionEditor$Save(nq)),
							$author$project$QuestionEditor$question_changed
						]));
				var history = A2(change, nq, model.history);
				var nmodel = $author$project$QuestionEditor$set_id_acc(
					_Utils_update(
						model,
						{history: history, saving: $author$project$QuestionEditor$Changed}));
				return _Utils_Tuple2(
					nmodel,
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								cmd,
								(!_Utils_eq(mchange, $author$project$History$NoChange)) ? changed_cmd : $elm$core$Platform$Cmd$none
							])));
			case 'GenerateVariableDebouncer':
				var dmsg = msg.a;
				return A4($Gizra$elm_debouncer$Debouncer$Messages$update, $author$project$QuestionEditor$update_active, $author$project$QuestionEditor$variable_debouncer_config, dmsg, model);
			case 'FindVariableReferencesDebouncer':
				var dmsg = msg.a;
				return A4($Gizra$elm_debouncer$Debouncer$Messages$update, $author$project$QuestionEditor$update_active, $author$project$QuestionEditor$find_variable_references_debouncer_config, dmsg, model);
			case 'UpdateTab':
				var tab_msg = msg.a;
				var _v4 = A2($author$project$Tabber$update, tab_msg, model.tab_state);
				var state = _v4.a;
				var tabcmd = _v4.b;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{tab_state: state}),
					A2($elm$core$Platform$Cmd$map, $author$project$QuestionEditor$UpdateTab, tabcmd));
			case 'AnswerNumbas':
				var res = msg.a;
				return A2(
					$elm$core$Result$withDefault,
					_Utils_Tuple2(model, $elm$core$Platform$Cmd$none),
					A2(
						$elm$json$Json$Decode$decodeValue,
						A2(
							$elm$json$Json$Decode$map,
							function (mm) {
								return A2($author$project$QuestionEditor$update_active, mm, model);
							},
							A2(
								$elm$json$Json$Decode$andThen,
								function (_v5) {
									var command = _v5.a;
									var value = _v5.b;
									return A2(
										$elm$json$Json$Decode$field,
										'key',
										$elm$json$Json$Decode$oneOf(
											_List_fromArray(
												[
													A2(
													$elm$json$Json$Decode$map,
													function (path) {
														return $author$project$QuestionEditor$UpdateQuestion(
															A2(
																$author$project$QuestionEditor$UpdatePart,
																path,
																A2(
																	$author$project$QuestionEditor$ChangePartSetting,
																	$author$project$QuestionEditor$ComputedSetting,
																	_Utils_Tuple2(
																		value,
																		_List_fromArray(
																			[
																				$author$project$Settings$field(command)
																			])))));
													},
													A2(
														$elm$json$Json$Decode$field,
														'part',
														A2(
															$elm$json$Json$Decode$andThen,
															A2(
																$elm$core$Basics$composeR,
																$author$project$QuestionEditor$parse_part_path,
																$elm_community$json_extra$Json$Decode$Extra$fromMaybe('Bad part path')),
															$elm$json$Json$Decode$string))),
													A2(
													$elm$json$Json$Decode$map,
													function (path) {
														return $author$project$QuestionEditor$UpdateQuestion(
															A2(
																$author$project$QuestionEditor$UpdateVariable,
																path,
																A2($author$project$QuestionEditor$ChangeVariableComputed, command, value)));
													},
													A2(
														$elm$json$Json$Decode$field,
														'variable',
														A2(
															$elm$json$Json$Decode$andThen,
															A2(
																$elm$core$Basics$composeR,
																$author$project$Util$first_two,
																$elm_community$json_extra$Json$Decode$Extra$fromMaybe('Bad variable path')),
															$elm$json$Json$Decode$list($elm$json$Json$Decode$int)))),
													A3(
													$elm_community$json_extra$Json$Decode$Extra$when,
													$elm$json$Json$Decode$string,
													$elm$core$Basics$eq('question'),
													$elm$json$Json$Decode$succeed(
														$author$project$QuestionEditor$UpdateQuestion(
															A2(
																$author$project$QuestionEditor$ChangeQuestionSetting,
																$author$project$QuestionEditor$ComputedSetting,
																_Utils_Tuple2(
																	value,
																	_List_fromArray(
																		[
																			$author$project$Settings$field(command)
																		]))))))
												])));
								},
								A3(
									$elm$json$Json$Decode$map2,
									$elm$core$Tuple$pair,
									A2($elm$json$Json$Decode$field, 'command', $elm$json$Json$Decode$string),
									A2($elm$json$Json$Decode$field, 'result', $elm$json$Json$Decode$value)))),
						res));
			case 'Save':
				var q = msg.a;
				var encoded_model = $author$project$QuestionEditor$encode_model(model);
				var encoded_model_string = A2($elm$json$Json$Encode$encode, 0, encoded_model);
				return ((!_Utils_eq(
					model.last_saved,
					$elm$core$Maybe$Just(encoded_model_string))) && (!_Utils_eq(
					model.saving,
					$author$project$QuestionEditor$Saving(encoded_model_string)))) ? _Utils_Tuple2(
					_Utils_update(
						model,
						{
							saving: $author$project$QuestionEditor$Saving(encoded_model_string)
						}),
					A2($author$project$QuestionEditor$save_question, encoded_model, model)) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			case 'FinishedSaving':
				var res = msg.a;
				var _v6 = model.saving;
				if (_v6.$ === 'Saving') {
					var str = _v6.a;
					return $author$project$QuestionEditor$nocmd(
						_Utils_update(
							model,
							{
								last_saved: $elm$core$Maybe$Just(str),
								saving: $author$project$QuestionEditor$Saved(res)
							}));
				} else {
					return $author$project$QuestionEditor$nocmd(model);
				}
			case 'StartAddingPart':
				var path = msg.a;
				var kind = msg.b;
				return $author$project$QuestionEditor$nocmd(
					_Utils_update(
						model,
						{
							adding_part: $elm$core$Maybe$Just(
								_Utils_Tuple2(path, kind))
						}));
			case 'Undo':
				return $author$project$QuestionEditor$compute_all(
					_Utils_update(
						model,
						{
							history: $author$project$History$undo(model.history)
						}));
			case 'Redo':
				return $author$project$QuestionEditor$compute_all(
					_Utils_update(
						model,
						{
							history: $author$project$History$redo(model.history)
						}));
			case 'SetExtensionSearch':
				var s = msg.a;
				return $author$project$QuestionEditor$nocmd(
					_Utils_update(
						model,
						{
							extension_search: A2($author$project$FilterList$update, model.extension_search, s)
						}));
			case 'SetFieldSearch':
				var s = msg.a;
				return $author$project$QuestionEditor$nocmd(
					_Utils_update(
						model,
						{
							field_search: A2($author$project$FilterList$update, model.field_search, s)
						}));
			case 'DragVariable':
				var dmsg = msg.a;
				var question = model.history.current;
				var _v7 = A2(
					$author$project$Reorder$update,
					dmsg,
					$author$project$QuestionEditor$reorder_variables_model(model));
				var _v8 = _v7.a;
				var nstate = _v8.a;
				var ncollection = _v8.b;
				var dcmd = _v7.b;
				var nngroups = A2(
					$elm$core$List$map,
					function (_v10) {
						var g = _v10.a;
						var v = _v10.b;
						return _Utils_update(
							g,
							{variables: v});
					},
					ncollection);
				var nquestion = _Utils_update(
					question,
					{variable_groups: nngroups});
				var _v9 = A2(
					$author$project$QuestionEditor$update_active,
					$author$project$QuestionEditor$UpdateQuestion(
						$author$project$QuestionEditor$SetVariableGroups(nngroups)),
					_Utils_update(
						model,
						{drag_variable_state: nstate}));
				var nmodel = _v9.a;
				var qcmd = _v9.b;
				return _Utils_Tuple2(
					nmodel,
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								qcmd,
								A2($elm$core$Platform$Cmd$map, $author$project$QuestionEditor$DragVariable, dcmd)
							])));
			default:
				return $author$project$QuestionEditor$nocmd(model);
		}
	});
var $author$project$QuestionEditor$update = F2(
	function (msg, model) {
		if (model.$ === 'ActiveModel') {
			var active = model.a;
			return A2(
				$elm$core$Tuple$mapFirst,
				$author$project$QuestionEditor$ActiveModel,
				A2($author$project$QuestionEditor$update_active, msg, active));
		} else {
			return $author$project$QuestionEditor$nocmd(model);
		}
	});
var $author$project$QuestionEditor$Redo = {$: 'Redo'};
var $author$project$QuestionEditor$SetFieldSearch = function (a) {
	return {$: 'SetFieldSearch', a: a};
};
var $author$project$QuestionEditor$Undo = {$: 'Undo'};
var $author$project$History$can_redo = function (history) {
	return !_Utils_eq(history.future, _List_Nil);
};
var $author$project$History$can_undo = function (history) {
	return !_Utils_eq(history.past, _List_Nil);
};
var $elm$html$Html$code = _VirtualDom_node('code');
var $elm$html$Html$details = _VirtualDom_node('details');
var $author$project$QuestionEditor$field_strings = function (_v0) {
	var tabs = _v0.a;
	var field = _v0.b;
	var plain_label = function (tab) {
		var _v1 = tab.label;
		if (_v1.$ === 'SimpleLabel') {
			var t = _v1.a;
			return t;
		} else {
			var r = _v1.a;
			return r.plain_text;
		}
	};
	return _Utils_ap(
		A2(
			$elm$core$List$map,
			A2($elm$core$Basics$composeR, $elm$core$Tuple$second, plain_label),
			tabs),
		_List_fromArray(
			[field.options.label]));
};
var $elm$html$Html$h1 = _VirtualDom_node('h1');
var $elm$html$Html$main_ = _VirtualDom_node('main');
var $elm$html$Html$summary = _VirtualDom_node('summary');
var $author$project$QuestionEditor$view_active = function (model) {
	var ui = model.ui;
	var view_tablist = A3($author$project$Tabber$view_tablist, ui, $author$project$QuestionEditor$UpdateTab, model.tab_state);
	var view_tabpanel = A2($author$project$Tabber$view_tabpanel, ui, model.tab_state);
	var saving_class = function () {
		var _v4 = model.saving;
		switch (_v4.$) {
			case 'Saved':
				return 'saved';
			case 'Changed':
				return 'changed';
			default:
				return 'saving';
		}
	}();
	var ready_to_download = $elm$core$Result$Ok(_Utils_Tuple0);
	var question = model.history.current;
	var qfield = function (k) {
		return A2($author$project$Settings$atField, k, question.settings);
	};
	var mt = $author$project$QuestionEditor$main_tabber(model);
	var icon = ui.icon;
	var all_fields = $author$project$Tabber$all_fields_in_tabber(mt);
	var debug_tab = function () {
		var show_label = function (tab) {
			var _v3 = tab.label;
			if (_v3.$ === 'SimpleLabel') {
				var t = _v3.a;
				return t;
			} else {
				var r = _v3.a;
				return r.plain_text;
			}
		};
		var show_at = function (addr) {
			var show_item = function (item) {
				switch (item.$) {
					case 'Index':
						var i = item.a;
						return $author$project$Util$fi(i);
					case 'Field':
						var f = item.a;
						return f;
					case 'Key':
						var k = item.a;
						return k;
					default:
						return '?';
				}
			};
			return A2(
				$elm$core$String$join,
				'.',
				A2($elm$core$List$map, show_item, addr));
		};
		var show_field = function (field) {
			return A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text(field.options.label),
						A2(
						$elm$html$Html$code,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(
								show_at(
									_Utils_ap(field.options.settings_prefix, field.options.settings.at)))
							]))
					]));
		};
		var show_tab = function (tab) {
			return A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$details,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$summary,
								_List_Nil,
								_List_fromArray(
									[
										A2(
										$elm$core$Maybe$withDefault,
										$elm$html$Html$text(''),
										A2($elm$core$Maybe$map, ui.icon, tab.icon)),
										$elm$html$Html$text(
										show_label(tab))
									])),
								A2(
								$elm$html$Html$ul,
								_List_Nil,
								A2($elm$core$List$map, show_field, tab.view.fields)),
								A2(
								$elm$html$Html$ul,
								_List_Nil,
								A2($elm$core$List$map, show_tabber, tab.tabbers))
							]))
					]));
		};
		var show_tabber = function (tabber) {
			var tabs = $author$project$Tabber$tabber_tabs(tabber);
			var name = $author$project$Tabber$tabber_name(tabber);
			return A2(
				$elm$html$Html$li,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Tabber ' + name),
						A2(
						$elm$html$Html$ul,
						_List_Nil,
						A2($elm$core$List$map, show_tab, tabs))
					]));
		};
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$ul,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('debug-fields')
						]),
					A2(
						$elm$core$List$map,
						function (f) {
							return A2(
								$elm$html$Html$li,
								_List_Nil,
								A2($author$project$QuestionEditor$field_breadcrumbs, ui, f));
						},
						all_fields)),
					A2(
					$elm$html$Html$ul,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('debug-tabbers')
						]),
					_List_fromArray(
						[
							show_tabber(mt)
						]))
				]));
	}();
	var field_search_modal = function () {
		var shown_fields = A3($author$project$FilterList$filter, $author$project$QuestionEditor$field_strings, all_fields, model.field_search);
		return A3(
			$elm$html$Html$node,
			'dialog',
			_List_fromArray(
				[
					$elm$html$Html$Attributes$id('field-search'),
					A2($elm$html$Html$Attributes$attribute, 'closedby', 'any')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$header,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('Search for a field')
								]))
						])),
					A2(
					$elm$html$Html$form,
					_List_fromArray(
						[
							$elm$html$Html$Events$onSubmit($author$project$QuestionEditor$NoOp)
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$p,
							_List_Nil,
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$for('field-search-query')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Search')
										])),
									$elm$html$Html$text(' '),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$type_('search'),
											$elm$html$Html$Attributes$id('field-search-query'),
											$elm$html$Html$Attributes$value(
											$author$project$FilterList$get_query(model.field_search)),
											$elm$html$Html$Events$onInput($author$project$QuestionEditor$SetFieldSearch)
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$ul,
							_List_Nil,
							A2(
								$elm$core$List$map,
								function (fref) {
									return A2(
										$elm$html$Html$li,
										_List_Nil,
										_List_fromArray(
											[
												A2($author$project$QuestionEditor$field_link, ui, fref)
											]));
								},
								shown_fields))
						]))
				]));
	}();
	return A2(
		$elm$html$Html$main_,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$id('loaded-content')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$header,
				_List_Nil,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$ol,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$id('location'),
								$elm$html$Html$Attributes$class('list-inline')
							]),
						A2(
							$elm$core$List$cons,
							A2(
								$elm$html$Html$li,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('project')
									]),
								_List_fromArray(
									[
										icon('project'),
										A2(
										$elm$html$Html$a,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$href(model.project.url)
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(model.project.name)
											]))
									])),
							A2(
								$elm$core$List$map,
								function (folder) {
									return A2(
										$elm$html$Html$li,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('folder')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$a,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$href(folder.url)
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(folder.name)
													]))
											]));
								},
								model.project.breadcrumbs))),
						A2(
						$elm$html$Html$h1,
						_List_Nil,
						_List_fromArray(
							[
								icon('question'),
								$author$project$QuestionEditor$mathjax_span(
								$author$project$Settings$getters.string(
									qfield('name')))
							])),
						A2($elm$html$Html$hr, _List_Nil, _List_Nil),
						A3(
						ui.button,
						'info',
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$attribute, 'commandfor', 'field-search'),
								A2($elm$html$Html$Attributes$attribute, 'command', 'show-modal')
							]),
						_List_fromArray(
							[
								ui.icon('search'),
								$elm$html$Html$text('Search for a field')
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class(saving_class),
								$elm$html$Html$Attributes$id('saving')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								function () {
									var _v0 = model.saving;
									switch (_v0.$) {
										case 'Saved':
											return 'Saved';
										case 'Changed':
											return 'Unsaved changes';
										default:
											return 'Saving...';
									}
								}())
							])),
						A3(
						ui.button,
						'',
						_List_fromArray(
							[
								$elm$html$Html$Attributes$disabled(
								!$author$project$History$can_undo(model.history)),
								$elm$html$Html$Events$onClick($author$project$QuestionEditor$Undo)
							]),
						_List_fromArray(
							[
								ui.icon('undo'),
								$elm$html$Html$text('Undo')
							])),
						A3(
						ui.button,
						'',
						_List_fromArray(
							[
								$elm$html$Html$Attributes$disabled(
								!$author$project$History$can_redo(model.history)),
								$elm$html$Html$Attributes$type_('button'),
								$elm$html$Html$Events$onClick($author$project$QuestionEditor$Redo)
							]),
						_List_fromArray(
							[
								ui.icon('redo'),
								$elm$html$Html$text('Redo')
							]))
					])),
				A2(
				$elm$html$Html$nav,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$id('tabs')
					]),
				A2(
					$elm$core$List$cons,
					A2(
						$elm$html$Html$a,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn success'),
								$elm$html$Html$Attributes$href(model.preview.url),
								$elm$html$Html$Attributes$target(model.preview.target),
								$elm$html$Html$Attributes$title('Run this question in a new window')
							]),
						_List_fromArray(
							[
								icon('play'),
								$elm$html$Html$text(' Run')
							])),
					_Utils_ap(
						A3(
							ui.dropdown,
							'organisation',
							_List_fromArray(
								[
									$elm$html$Html$text('Organisation')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$a,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('warning'),
													$elm$html$Html$Attributes$href(model.urls.copy),
													$elm$html$Html$Attributes$target('_blank')
												]),
											_List_fromArray(
												[
													icon('copy'),
													$elm$html$Html$text('Make a copy')
												]))
										])),
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$a,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('danger'),
													$elm$html$Html$Attributes$href(model.urls._delete)
												]),
											_List_fromArray(
												[
													icon('remove'),
													$elm$html$Html$text('Delete')
												]))
										])),
									A2($elm$html$Html$hr, _List_Nil, _List_Nil),
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$a,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('add-to-queue'),
													$elm$html$Html$Attributes$href('#'),
													A2(
													$elm$html$Html$Attributes$attribute,
													'data-question-id',
													$author$project$Util$fi(model.pk))
												]),
											_List_fromArray(
												[
													icon('list'),
													$elm$html$Html$text('Add to a queue')
												]))
										])),
									A2(
									$elm$html$Html$li,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$a,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('add-to-queue'),
													$elm$html$Html$Attributes$href('#'),
													A2(
													$elm$html$Html$Attributes$attribute,
													'data-question-id',
													$author$project$Util$fi(model.pk))
												]),
											_List_fromArray(
												[
													icon('basket'),
													$elm$html$Html$text('Add to your basket')
												]))
										]))
								])),
						_Utils_ap(
							A3(
								ui.dropdown,
								'download',
								_List_fromArray(
									[
										icon('download'),
										$elm$html$Html$text('Download')
									]),
								_List_fromArray(
									[
										function () {
										if (ready_to_download.$ === 'Ok') {
											return A2(
												$elm$html$Html$li,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('alert success')
													]),
												_List_fromArray(
													[
														icon('ok'),
														$elm$html$Html$text('This question is ready to download.')
													]));
										} else {
											var err = ready_to_download.a;
											return A2(
												$elm$html$Html$li,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('alert danger')
													]),
												_List_fromArray(
													[
														icon('danger'),
														$elm$html$Html$text('This question might need some attention: '),
														err
													]));
										}
									}(),
										A2(
										$elm$html$Html$li,
										_List_Nil,
										_List_fromArray(
											[
												A2(
												$elm$html$Html$a,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$href(model.urls.download + ('?scorm=true&token=' + model.share.view))
													]),
												_List_fromArray(
													[
														icon('package'),
														$elm$html$Html$text('SCORM package')
													]))
											])),
										A2(
										$elm$html$Html$li,
										_List_Nil,
										_List_fromArray(
											[
												A2(
												$elm$html$Html$a,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$href(model.urls.download + ('?token=' + model.share.view))
													]),
												_List_fromArray(
													[
														icon('package'),
														$elm$html$Html$text('standalone .zip (no SCORM)')
													]))
											])),
										A2(
										$elm$html$Html$li,
										_List_Nil,
										_List_fromArray(
											[
												A2(
												$elm$html$Html$a,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$href(model.urls.source + ('?token=' + model.share.view))
													]),
												_List_fromArray(
													[
														icon('file'),
														$elm$html$Html$text('source')
													]))
											]))
									])),
							_List_fromArray(
								[
									A2(view_tablist, mt, _List_Nil)
								]))))),
				view_tabpanel(mt),
				field_search_modal
			]));
};
var $author$project$QuestionEditor$view_error = function (error) {
	return A2(
		$elm$html$Html$main_,
		_List_Nil,
		_List_fromArray(
			[
				$elm$html$Html$text(
				$elm$json$Json$Decode$errorToString(error))
			]));
};
var $author$project$QuestionEditor$view = function (model) {
	if (model.$ === 'ActiveModel') {
		var active = model.a;
		return $author$project$QuestionEditor$view_active(active);
	} else {
		var error = model.a;
		return $author$project$QuestionEditor$view_error(error);
	}
};
var $author$project$QuestionEditor$main = $elm$browser$Browser$element(
	{init: $author$project$QuestionEditor$init, subscriptions: $author$project$QuestionEditor$subscriptions, update: $author$project$QuestionEditor$update, view: $author$project$QuestionEditor$view});
_Platform_export({'QuestionEditor':{'init':$author$project$QuestionEditor$main($elm$json$Json$Decode$value)(0)}});}(this));