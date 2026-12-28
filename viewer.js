/* Required Notice: Copyright KirillP-Dev (https://github.com/KirillP-Dev/foild-embed). PolyForm Noncommercial License 1.0.0, see LICENSE.md. */
(() => {
//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.sign === 'undefined') {
  Math.sign = function (x) {
    x = +x; // convert to a number
    if (x === 0 || isNaN(x)) {
      return Number(x);
    }
    return x > 0 ? 1 : -1;
  };
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
if (typeof String.prototype.endsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'endsWith', {value: function (searchString, position) {
    var subjectString = this.toString();
    if (position === undefined || position > subjectString.length) {
      position = subjectString.length;
    }
    position -= searchString.length;
    var lastIndex = subjectString.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  }});
}
//endregion
globalThis['dev.foilcards:foild-core'] = function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var hypot = Math.hypot;
  var sign = Math.sign;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForCompanion(Companion);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Number_0, Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtList, Collection]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, Collection, KtSet]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, KtList, Collection]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [Collection, KtSet, AbstractMutableSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, Collection, KtSet]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.j();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.n4(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForObject(EmptyHolder, 'EmptyHolder');
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, Collection, KtSet]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Regex, 'Regex');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForCompanion(Companion_4);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
  initMetadataForCompanion(Companion_5);
  initMetadataForCompanion(Companion_6);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
  initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, AbstractList]);
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(Foil, 'Foil', VOID, Enum);
  initMetadataForClass(Treatment, 'Treatment');
  initMetadataForClass(Card, 'Card');
  initMetadataForClass(Print, 'Print', Print);
  initMetadataForClass(PlainTwin, 'PlainTwin');
  initMetadataForClass(Look, 'Look');
  initMetadataForClass(SpecialFrames, 'SpecialFrames');
  initMetadataForClass(FaceMarks, 'FaceMarks', FaceMarks);
  initMetadataForClass(TypeLine, 'TypeLine');
  initMetadataForClass(Family, 'Family');
  initMetadataForClass(Point, 'Point');
  initMetadataForClass(FoilStar, 'FoilStar', VOID, Enum);
  initMetadataForClass(Logo, 'Logo');
  initMetadataForClass(Ring, 'Ring');
  initMetadataForClass(PowerBox, 'PowerBox');
  initMetadataForClass(SerialPlate, 'SerialPlate');
  initMetadataForClass(Stamp, 'Stamp', VOID, Enum);
  initMetadataForClass(Way, 'Way');
  initMetadataForClass(CardLogo, 'CardLogo');
  initMetadataForClass(FoilCard, 'FoilCard');
  initMetadataForClass(JsJson, 'JsJson');
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function toSet(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.d(item);
    }
    return destination;
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function firstOrNull(_this__u8e3s4) {
    return _this__u8e3s4.j() ? null : _this__u8e3s4.i(0);
  }
  function toSet_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptySet();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.i(0);
          } else {
            tmp_0 = _this__u8e3s4.f().h();
          }

          tmp = setOf(tmp_0);
          break;
        default:
          tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.k())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.k() : false) ? _this__u8e3s4.i(index) : null;
  }
  function first(_this__u8e3s4) {
    if (_this__u8e3s4.j())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.i(0);
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.k())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first_0(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      list.d(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function sorted(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.k() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sort(this_0);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList(_this__u8e3s4);
    sort_0(this_1);
    return this_1;
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      destination.d(item);
    }
    return destination;
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.i(0);
          } else {
            tmp_0 = _this__u8e3s4.f().h();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList_0(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList(_this__u8e3s4));
  }
  function first_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.h();
    }
  }
  function toMutableList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList_0(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function toMutableList_0(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_8.o(_this__u8e3s4, to, -1);
  }
  function minus(_this__u8e3s4, element) {
    var result = LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.k()));
    var removed = false;
    // Inline function 'kotlin.collections.filterTo' call
    var _iterator__ex2g4s = _this__u8e3s4.f();
    while (_iterator__ex2g4s.g()) {
      var element_0 = _iterator__ex2g4s.h();
      var tmp;
      if (!removed && equals(element_0, element)) {
        removed = true;
        tmp = false;
      } else {
        tmp = true;
      }
      if (tmp) {
        result.d(element_0);
      }
    }
    return result;
  }
  function take_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring(_this__u8e3s4, 0, coerceAtMost(n, _this__u8e3s4.length));
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char() {
  }
  function KtList() {
  }
  function Collection() {
  }
  function KtSet() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function Companion() {
  }
  var Companion_instance;
  function Companion_getInstance() {
    return Companion_instance;
  }
  function Enum(name, ordinal) {
    this.w_1 = name;
    this.x_1 = ordinal;
  }
  protoOf(Enum).y = function (other) {
    return compareTo(this.x_1, other.x_1);
  };
  protoOf(Enum).c = function (other) {
    return this.y(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.w_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_0() {
    Companion_instance_0 = this;
    this.z_1 = new Long(0, -2147483648);
    this.a1_1 = new Long(-1, 2147483647);
    this.b1_1 = 8;
    this.c1_1 = 64;
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  function Long(low, high) {
    Companion_getInstance_0();
    Number_0.call(this);
    this.d1_1 = low;
    this.e1_1 = high;
  }
  protoOf(Long).f1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).c = function (other) {
    return this.f1(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function implement(interfaces) {
    var maxSize = 1;
    var masks = [];
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var currentSize = maxSize;
      var tmp0_elvis_lhs = i.prototype.$imask$;
      var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
      if (!(imask == null)) {
        masks.push(imask);
        currentSize = imask.length;
      }
      var iid = i.$metadata$.iid;
      var tmp;
      if (iid == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = bitMaskWith(iid);
      }
      var iidImask = tmp;
      if (!(iidImask == null)) {
        masks.push(iidImask);
        currentSize = Math.max(currentSize, iidImask.length);
      }
      if (currentSize > maxSize) {
        maxSize = currentSize;
      }
    }
    return compositeBitMask(maxSize, masks);
  }
  function bitMaskWith(activeBit) {
    var numberIndex = activeBit >> 5;
    var intArray = new Int32Array(numberIndex + 1 | 0);
    var positionInNumber = activeBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
    return intArray;
  }
  function compositeBitMask(capacity, masks) {
    var tmp = 0;
    var tmp_0 = new Int32Array(capacity);
    while (tmp < capacity) {
      var tmp_1 = tmp;
      var result = 0;
      var inductionVariable = 0;
      var last = masks.length;
      while (inductionVariable < last) {
        var mask = masks[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (tmp_1 < mask.length) {
          result = result | mask[tmp_1];
        }
      }
      tmp_0[tmp_1] = result;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function isBitSet(_this__u8e3s4, possibleActiveBit) {
    var numberIndex = possibleActiveBit >> 5;
    if (numberIndex > _this__u8e3s4.length)
      return false;
    var positionInNumber = possibleActiveBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
  }
  function FunctionAdapter() {
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.e1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.e1_1 & 65535;
    var a16 = _this__u8e3s4.d1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.d1_1 & 65535;
    var b48 = other.e1_1 >>> 16 | 0;
    var b32 = other.e1_1 & 65535;
    var b16 = other.d1_1 >>> 16 | 0;
    var b00 = other.d1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.e1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.e1_1 & 65535;
    var a16 = _this__u8e3s4.d1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.d1_1 & 65535;
    var b48 = other.e1_1 >>> 16 | 0;
    var b32 = other.e1_1 & 65535;
    var b16 = other.d1_1 >>> 16 | 0;
    var b00 = other.d1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.d1_1 << numBits_0, _this__u8e3s4.e1_1 << numBits_0 | (_this__u8e3s4.d1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.d1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.d1_1 >>> numBits_0 | 0 | _this__u8e3s4.e1_1 << (32 - numBits_0 | 0), _this__u8e3s4.e1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.e1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.e1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.d1_1, ~_this__u8e3s4.e1_1);
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.d1_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.e1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.e1_1 === other.e1_1 && _this__u8e3s4.d1_1 === other.d1_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.d1_1 ^ l.e1_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.e1_1 < 0;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.e1_1 === 0 && _this__u8e3s4.d1_1 === 0;
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.d1_1 & 1) === 1;
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.d1_1 >= 0 ? _this__u8e3s4.d1_1 : 4.294967296E9 + _this__u8e3s4.d1_1;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.c(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    return obj1 === obj2;
  }
  function unboxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    var iid = kind === 'interface' ? generateInterfaceId() : VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    if (!(interfaces == null)) {
      var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
      receiver.$imask$ = implement(interfaces);
    }
  }
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isInterface(obj, iface) {
    return isInterfaceImpl(obj, iface.$metadata$.iid);
  }
  function isInterfaceImpl(obj, iface) {
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var mask = tmp;
    return isBitSet(mask, iface);
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function sort(_this__u8e3s4) {
    if (_this__u8e3s4.length > 1) {
      sortArray(_this__u8e3s4);
    }
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return fillFrom(_this__u8e3s4, new Int32Array(newSize));
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function minOf(a, other) {
    var min = a;
    var inductionVariable = 0;
    var last = other.length;
    while (inductionVariable < last) {
      var e = other[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var a_0 = min;
      min = Math.min(a_0, e);
    }
    return min;
  }
  function isDigitImpl(_this__u8e3s4) {
    return digitToIntImpl(_this__u8e3s4) >= 0;
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().h1_1, ch);
    var diff = ch - Digit_getInstance().h1_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.h1_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function Comparator() {
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = [element];
    return new ArrayList(tmp$ret$2);
  }
  function sort_0(_this__u8e3s4) {
    collectionsSort(_this__u8e3s4, naturalOrder());
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_4.j1(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_4.j1(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function collectionsSort(list, comparator) {
    if (list.k() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.k1(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).l1 = function () {
  };
  function IteratorImpl($outer) {
    this.o1_1 = $outer;
    this.m1_1 = 0;
    this.n1_1 = -1;
  }
  protoOf(IteratorImpl).g = function () {
    return this.m1_1 < this.o1_1.k();
  };
  protoOf(IteratorImpl).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.m1_1;
    this.m1_1 = _unary__edvuaz + 1 | 0;
    tmp.n1_1 = _unary__edvuaz;
    return this.o1_1.i(this.n1_1);
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.p1_1 = 0;
  }
  protoOf(AbstractMutableList).d = function (element) {
    this.l1();
    this.q1(this.k(), element);
    return true;
  };
  protoOf(AbstractMutableList).f = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).p = function (element) {
    return this.r1(element) >= 0;
  };
  protoOf(AbstractMutableList).r1 = function (element) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (equals(item, element)) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    return tmp$ret$1;
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.s1(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_4.t1(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.w1_1 = null;
    this.x1_1 = null;
  }
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_6.c2(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_6.d2(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function Companion_1() {
    Companion_instance_1 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.n_1 = true;
    tmp.e2_1 = this_0;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.f2(index, $this.k());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.g2(index, $this.k());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_1();
    AbstractMutableList.call(this);
    this.m_1 = array;
    this.n_1 = false;
  }
  protoOf(ArrayList).h2 = function () {
    this.l1();
    this.n_1 = true;
    return this.k() > 0 ? this : Companion_getInstance_1().e2_1;
  };
  protoOf(ArrayList).k = function () {
    return this.m_1.length;
  };
  protoOf(ArrayList).i = function (index) {
    var tmp = this.m_1[rangeCheck(this, index)];
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).k1 = function (index, element) {
    this.l1();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.m_1[index];
    this.m_1[index] = element;
    var tmp = this_0;
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).d = function (element) {
    this.l1();
    // Inline function 'kotlin.js.asDynamic' call
    this.m_1.push(element);
    this.p1_1 = this.p1_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).q1 = function (index, element) {
    this.l1();
    // Inline function 'kotlin.js.asDynamic' call
    this.m_1.splice(insertionRangeCheck(this, index), 0, element);
    this.p1_1 = this.p1_1 + 1 | 0;
  };
  protoOf(ArrayList).r1 = function (element) {
    return indexOf(this.m_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.m_1);
  };
  protoOf(ArrayList).i2 = function () {
    return [].slice.call(this.m_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.i2();
  };
  protoOf(ArrayList).l1 = function () {
    if (this.n_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArray(array) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArray$lambda;
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), naturalOrder());
    }
  }
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), comparator);
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArray$lambda(a, b) {
    return compareTo(a, b);
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.n2_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  protoOf(HashMap).t = function (key) {
    return this.n2_1.p2(key);
  };
  protoOf(HashMap).v = function () {
    var tmp0_elvis_lhs = this.o2_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.n2_1);
      this.o2_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).u = function (key) {
    return this.n2_1.u(key);
  };
  protoOf(HashMap).y1 = function (key, value) {
    return this.n2_1.y1(key, value);
  };
  protoOf(HashMap).k = function () {
    return this.n2_1.k();
  };
  function HashMap() {
    this.o2_1 = null;
  }
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).f = function () {
    return this.r2_1.s2();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.r2_1 = backing;
  }
  protoOf(HashMapEntrySetBase).k = function () {
    return this.r2_1.k();
  };
  protoOf(HashMapEntrySetBase).j = function () {
    return this.r2_1.k() === 0;
  };
  protoOf(HashMapEntrySetBase).t2 = function (element) {
    return this.r2_1.v2(element);
  };
  protoOf(HashMapEntrySetBase).p = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.t2((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).u2 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).d = function (element) {
    return this.u2((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).q = function (elements) {
    return this.r2_1.w2(elements);
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.x2_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, $this) {
    HashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).d = function (element) {
    return this.x2_1.y1(element, true) == null;
  };
  protoOf(HashSet).p = function (element) {
    return this.x2_1.p2(element);
  };
  protoOf(HashSet).j = function () {
    return this.x2_1.k() === 0;
  };
  protoOf(HashSet).f = function () {
    return this.x2_1.y2();
  };
  protoOf(HashSet).k = function () {
    return this.x2_1.k();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast_0(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.j3_1.g3_1 === $this.l3_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_2, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity) {
    return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.z2_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.c3_1.length;
  }
  function registerModification($this) {
    $this.g3_1 = $this.g3_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.e3_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.e3_1 | 0;
    var gaps = $this.e3_1 - $this.k() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_4.m3(_get_capacity__a9k9f3($this), minCapacity);
      $this.z2_1 = copyOfUninitializedElements($this.z2_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.a3_1;
      tmp.a3_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.b3_1 = copyOf($this.b3_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_2, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.a3_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.a3_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.f3_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.a3_1;
    while (i < $this.e3_1) {
      var hash = $this.b3_1[i];
      if (hash >= 0) {
        $this.z2_1[j] = $this.z2_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.b3_1[j] = hash;
          $this.c3_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.z2_1, j, $this.e3_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.e3_1);
    }
    $this.e3_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.e3_1 > $this.h3_1) {
      compact($this, false);
    }
    $this.c3_1 = new Int32Array(newHashSize);
    $this.f3_1 = computeShift(Companion_instance_2, newHashSize);
    var i = 0;
    while (i < $this.e3_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.z2_1[i]);
    var probesLeft = $this.d3_1;
    while (true) {
      var index = $this.c3_1[hash_0];
      if (index === 0) {
        $this.c3_1[hash_0] = i + 1 | 0;
        $this.b3_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.d3_1;
    while (true) {
      var index = $this.c3_1[hash_0];
      if (index === 0)
        return -1;
      if (index > 0 && equals($this.z2_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function addKey($this, key) {
    $this.n3();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.d3_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.c3_1[hash_0];
        if (index <= 0) {
          if ($this.e3_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.e3_1;
          $this.e3_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.z2_1[putIndex] = key;
          $this.b3_1[putIndex] = hash_0;
          $this.c3_1[hash_0] = putIndex + 1 | 0;
          $this.h3_1 = $this.h3_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.d3_1)
            $this.d3_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.z2_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function contentEquals($this, other) {
    return $this.h3_1 === other.k() && $this.w2(other.v());
  }
  function Companion_2() {
    this.o3_1 = -1640531527;
    this.p3_1 = 8;
    this.q3_1 = 2;
    this.r3_1 = -1;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function Itr(map) {
    this.s3_1 = map;
    this.t3_1 = 0;
    this.u3_1 = -1;
    this.v3_1 = this.s3_1.g3_1;
    this.w3();
  }
  protoOf(Itr).w3 = function () {
    while (this.t3_1 < this.s3_1.e3_1 && this.s3_1.b3_1[this.t3_1] < 0) {
      this.t3_1 = this.t3_1 + 1 | 0;
    }
  };
  protoOf(Itr).g = function () {
    return this.t3_1 < this.s3_1.e3_1;
  };
  protoOf(Itr).x3 = function () {
    if (!(this.s3_1.g3_1 === this.v3_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).h = function () {
    this.x3();
    if (this.t3_1 >= this.s3_1.e3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.t3_1;
    this.t3_1 = _unary__edvuaz + 1 | 0;
    tmp.u3_1 = _unary__edvuaz;
    var result = this.s3_1.z2_1[this.u3_1];
    this.w3();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).h = function () {
    this.x3();
    if (this.t3_1 >= this.s3_1.e3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.t3_1;
    this.t3_1 = _unary__edvuaz + 1 | 0;
    tmp.u3_1 = _unary__edvuaz;
    var result = new EntryRef(this.s3_1, this.u3_1);
    this.w3();
    return result;
  };
  protoOf(EntriesItr).g4 = function () {
    if (this.t3_1 >= this.s3_1.e3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.t3_1;
    this.t3_1 = _unary__edvuaz + 1 | 0;
    tmp.u3_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.s3_1.z2_1[this.u3_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.s3_1.a3_1)[this.u3_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.w3();
    return result;
  };
  protoOf(EntriesItr).h4 = function (sb) {
    if (this.t3_1 >= this.s3_1.e3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.t3_1;
    this.t3_1 = _unary__edvuaz + 1 | 0;
    tmp.u3_1 = _unary__edvuaz;
    var key = this.s3_1.z2_1[this.u3_1];
    if (equals(key, this.s3_1))
      sb.k4('(this Map)');
    else
      sb.j4(key);
    sb.l4(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.s3_1.a3_1)[this.u3_1];
    if (equals(value, this.s3_1))
      sb.k4('(this Map)');
    else
      sb.j4(value);
    this.w3();
  };
  function EntryRef(map, index) {
    this.j3_1 = map;
    this.k3_1 = index;
    this.l3_1 = this.j3_1.g3_1;
  }
  protoOf(EntryRef).r = function () {
    checkForComodification(this);
    return this.j3_1.z2_1[this.k3_1];
  };
  protoOf(EntryRef).s = function () {
    checkForComodification(this);
    return ensureNotNull(this.j3_1.a3_1)[this.k3_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.r(), this.r());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.s(), this.s());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.r();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.s();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.r()) + '=' + toString_0(this.s());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.z2_1 = keysArray;
    this.a3_1 = valuesArray;
    this.b3_1 = presenceArray;
    this.c3_1 = hashArray;
    this.d3_1 = maxProbeDistance;
    this.e3_1 = length;
    this.f3_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
    this.g3_1 = 0;
    this.h3_1 = 0;
    this.i3_1 = false;
  }
  protoOf(InternalHashMap).k = function () {
    return this.h3_1;
  };
  protoOf(InternalHashMap).m4 = function () {
    this.n3();
    this.i3_1 = true;
  };
  protoOf(InternalHashMap).u = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.a3_1)[index];
  };
  protoOf(InternalHashMap).p2 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).y1 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.s2();
    while (it.g()) {
      result = result + it.g4() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.h3_1, 3) | 0);
    sb.k4('{');
    var i = 0;
    var it = this.s2();
    while (it.g()) {
      if (i > 0) {
        sb.k4(', ');
      }
      it.h4(sb);
      i = i + 1 | 0;
    }
    sb.k4('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).n3 = function () {
    if (this.i3_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).v2 = function (entry) {
    var index = findKey(this, entry.r());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.a3_1)[index], entry.s());
  };
  protoOf(InternalHashMap).n4 = function (entry) {
    return this.v2(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).y2 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).s2 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_1(internalMap, $this) {
    HashMap_init_$Init$(internalMap, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_1(internalMap) {
    return LinkedHashMap_init_$Init$_1(internalMap, objectCreate(protoOf(LinkedHashMap)));
  }
  function EmptyHolder() {
    EmptyHolder_instance = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = InternalHashMap_init_$Create$_0(0);
    this_0.m4();
    tmp.o4_1 = LinkedHashMap_init_$Create$_1(this_0);
  }
  var EmptyHolder_instance;
  function EmptyHolder_getInstance() {
    if (EmptyHolder_instance == null)
      new EmptyHolder();
    return EmptyHolder_instance;
  }
  protoOf(LinkedHashMap).h2 = function () {
    this.n2_1.m4();
    var tmp;
    if (this.k() > 0) {
      tmp = this;
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = EmptyHolder_getInstance().o4_1;
    }
    return tmp;
  };
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_1(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_0(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(initialCapacity) {
    return LinkedHashSet_init_$Init$_1(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet() {
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function NumberFormatException_init_$Init$($this) {
    IllegalArgumentException_init_$Init$($this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$() {
    var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$);
    return tmp;
  }
  function NumberFormatException_init_$Init$_0(message, $this) {
    IllegalArgumentException_init_$Init$_0(message, $this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$_0(message) {
    var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$_0);
    return tmp;
  }
  function NumberFormatException() {
    captureStack(this, NumberFormatException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function reset(_this__u8e3s4) {
    _this__u8e3s4.lastIndex = 0;
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.i4_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.i4_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.i4_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).l4 = function (value) {
    this.i4_1 = this.i4_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).e = function (value) {
    this.i4_1 = this.i4_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).j4 = function (value) {
    this.i4_1 = this.i4_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).k4 = function (value) {
    var tmp = this;
    var tmp_0 = this.i4_1;
    tmp.i4_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.i4_1;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function isDigit(_this__u8e3s4) {
    if (_Char___init__impl__6a9atx(48) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57) : false) {
      return true;
    }
    if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
      return false;
    }
    return isDigitImpl(_this__u8e3s4);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toInt(_this__u8e3s4) {
    var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      numberFormatError(_this__u8e3s4);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  function Regex_init_$Init$(pattern, $this) {
    Regex.call($this, pattern, emptySet());
    return $this;
  }
  function Regex_init_$Create$(pattern) {
    return Regex_init_$Init$(pattern, objectCreate(protoOf(Regex)));
  }
  function Companion_3() {
    Companion_instance_3 = this;
    this.x4_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
    this.y4_1 = new RegExp('[\\\\$]', 'g');
    this.z4_1 = new RegExp('\\$', 'g');
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    if (Companion_instance_3 == null)
      new Companion_3();
    return Companion_instance_3;
  }
  function Regex(pattern, options) {
    Companion_getInstance_3();
    this.a5_1 = pattern;
    this.b5_1 = toSet_0(options);
    this.c5_1 = new RegExp(pattern, toFlags(options, 'gu'));
    this.d5_1 = null;
    this.e5_1 = null;
  }
  protoOf(Regex).f5 = function (input) {
    reset(this.c5_1);
    var match = this.c5_1.exec(toString_1(input));
    return !(match == null) && match.index === 0 && this.c5_1.lastIndex === charSequenceLength(input);
  };
  protoOf(Regex).toString = function () {
    return this.c5_1.toString();
  };
  function toFlags(_this__u8e3s4, prepend) {
    return joinToString_0(_this__u8e3s4, '', prepend, VOID, VOID, VOID, toFlags$lambda);
  }
  function toFlags$lambda(it) {
    return it.i5_1;
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function compareTo_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$3 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$3, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$7 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$7, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.j5_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).k5 = function (a, b) {
    return this.j5_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.k5(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).g1 = function () {
    return this.j5_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.g1(), other.g1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.g1());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_0(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function endsWith(_this__u8e3s4, suffix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeEndsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.endsWith(suffix);
    } else
      return regionMatches(_this__u8e3s4, _this__u8e3s4.length - suffix.length | 0, suffix, 0, suffix.length, ignoreCase);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).p = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.j();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var element_0 = _iterator__ex2g4s.h();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).q = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.j();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.p(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).j = function () {
    return this.k() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.m5_1 = $outer;
    this.l5_1 = 0;
  }
  protoOf(IteratorImpl_0).g = function () {
    return this.l5_1 < this.m5_1.k();
  };
  protoOf(IteratorImpl_0).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.l5_1;
    this.l5_1 = _unary__edvuaz + 1 | 0;
    return this.m5_1.i(_unary__edvuaz);
  };
  function Companion_4() {
    this.i1_1 = 2147483639;
  }
  protoOf(Companion_4).f2 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).g2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).j1 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_4).m3 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_4).t1 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var e = _iterator__ex2g4s.h();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_4).s1 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    var otherIterator = other.f();
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var elem = _iterator__ex2g4s.h();
      var elemOther = otherIterator.h();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).f = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.s1(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_4.t1(this);
  };
  function toString_2($this, entry) {
    return toString_3($this, entry.r()) + '=' + toString_3($this, entry.s());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.v();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (equals(element.r(), key)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function Companion_5() {
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_2(this$0, it);
    };
  }
  function AbstractMap() {
    this.z1_1 = null;
    this.a2_1 = null;
  }
  protoOf(AbstractMap).t = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).b2 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.r();
    var value = entry.s();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).u(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).t(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.k() === other.k()))
      return false;
    var tmp0 = other.v();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.j();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.b2(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).u = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.s();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.v());
  };
  protoOf(AbstractMap).j = function () {
    return this.k() === 0;
  };
  protoOf(AbstractMap).k = function () {
    return this.v().k();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.v();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  function Companion_6() {
  }
  protoOf(Companion_6).d2 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_6).c2 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    return c.q(other);
  };
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.j()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.k();
    var destination = Array(size);
    var iterator = collection.f();
    var index = 0;
    while (iterator.g()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.h();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function get_indices(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.k() - 1 | 0);
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.i(0));
      default:
        return _this__u8e3s4;
    }
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.n5_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.j();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).k = function () {
    return 0;
  };
  protoOf(EmptyList).j = function () {
    return true;
  };
  protoOf(EmptyList).o5 = function (element) {
    return false;
  };
  protoOf(EmptyList).p = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.o5(tmp);
  };
  protoOf(EmptyList).i = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).f = function () {
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).g = function () {
    return false;
  };
  protoOf(EmptyIterator).h = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.k();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function getOrImplicitDefault(_this__u8e3s4, key) {
    if (isInterface(_this__u8e3s4, MapWithDefault))
      return _this__u8e3s4.p5(key);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.getOrElseNullable' call
      var value = _this__u8e3s4.u(key);
      if (value == null && !_this__u8e3s4.t(key)) {
        throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
      } else {
        tmp$ret$0 = (value == null ? true : !(value == null)) ? value : THROW_CCE();
        break $l$block;
      }
    }
    return tmp$ret$0;
  }
  function MapWithDefault() {
  }
  function mapOf(pairs) {
    return pairs.length > 0 ? toMap(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
  }
  function getValue(_this__u8e3s4, key) {
    return getOrImplicitDefault(_this__u8e3s4, key);
  }
  function toMap(_this__u8e3s4, destination) {
    // Inline function 'kotlin.apply' call
    putAll(destination, _this__u8e3s4);
    return destination;
  }
  function emptyMap() {
    var tmp = EmptyMap_getInstance();
    return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
  }
  function putAll(_this__u8e3s4, pairs) {
    var inductionVariable = 0;
    var last = pairs.length;
    while (inductionVariable < last) {
      var _destruct__k2r9zo = pairs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = _destruct__k2r9zo.s5();
      var value = _destruct__k2r9zo.t5();
      _this__u8e3s4.y1(key, value);
    }
  }
  function EmptyMap() {
    EmptyMap_instance = this;
    this.u5_1 = new Long(-888910638, 1920087921);
  }
  protoOf(EmptyMap).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp = other.j();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyMap).hashCode = function () {
    return 0;
  };
  protoOf(EmptyMap).toString = function () {
    return '{}';
  };
  protoOf(EmptyMap).k = function () {
    return 0;
  };
  protoOf(EmptyMap).j = function () {
    return true;
  };
  protoOf(EmptyMap).v5 = function (key) {
    return false;
  };
  protoOf(EmptyMap).t = function (key) {
    if (!(key == null ? true : !(key == null)))
      return false;
    return this.v5((key == null ? true : !(key == null)) ? key : THROW_CCE());
  };
  protoOf(EmptyMap).w5 = function (key) {
    return null;
  };
  protoOf(EmptyMap).u = function (key) {
    if (!(key == null ? true : !(key == null)))
      return null;
    return this.w5((key == null ? true : !(key == null)) ? key : THROW_CCE());
  };
  protoOf(EmptyMap).v = function () {
    return EmptySet_getInstance();
  };
  var EmptyMap_instance;
  function EmptyMap_getInstance() {
    if (EmptyMap_instance == null)
      new EmptyMap();
    return EmptyMap_instance;
  }
  function IntIterator() {
  }
  protoOf(IntIterator).h = function () {
    return this.x5();
  };
  function setOf_0(elements) {
    return toSet(elements);
  }
  function emptySet() {
    return EmptySet_getInstance();
  }
  function optimizeReadOnlySet(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4.f().h());
      default:
        return _this__u8e3s4;
    }
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.y5_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.j();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).k = function () {
    return 0;
  };
  protoOf(EmptySet).j = function () {
    return true;
  };
  protoOf(EmptySet).o5 = function (element) {
    return false;
  };
  protoOf(EmptySet).p = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.o5(tmp);
  };
  protoOf(EmptySet).z5 = function (elements) {
    return elements.j();
  };
  protoOf(EmptySet).q = function (elements) {
    return this.z5(elements);
  };
  protoOf(EmptySet).f = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function naturalOrder() {
    var tmp = NaturalOrderComparator_instance;
    return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
  }
  function NaturalOrderComparator() {
  }
  protoOf(NaturalOrderComparator).a6 = function (a, b) {
    return compareTo(a, b);
  };
  protoOf(NaturalOrderComparator).compare = function (a, b) {
    var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
    return this.a6(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
  };
  var NaturalOrderComparator_instance;
  function NaturalOrderComparator_getInstance() {
    return NaturalOrderComparator_instance;
  }
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.b6_1 = entries;
  }
  protoOf(EnumEntriesList).k = function () {
    return this.b6_1.length;
  };
  protoOf(EnumEntriesList).i = function (index) {
    Companion_instance_4.f2(index, this.b6_1.length);
    return this.b6_1[index];
  };
  protoOf(EnumEntriesList).c6 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.b6_1, element.x_1);
    return target === element;
  };
  protoOf(EnumEntriesList).p = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.c6(element instanceof Enum ? element : THROW_CCE());
  };
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Companion_7() {
    Companion_instance_7 = this;
    this.d6_1 = new IntRange(1, 0);
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 == null)
      new Companion_7();
    return Companion_instance_7;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_7();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).j = function () {
    return this.h6_1 > this.i6_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.j() && other.j() || (this.h6_1 === other.h6_1 && this.i6_1 === other.i6_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.j() ? -1 : imul(31, this.h6_1) + this.i6_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.h6_1 + '..' + this.i6_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.k6_1 = step;
    this.l6_1 = last;
    this.m6_1 = this.k6_1 > 0 ? first <= last : first >= last;
    this.n6_1 = this.m6_1 ? first : this.l6_1;
  }
  protoOf(IntProgressionIterator).g = function () {
    return this.m6_1;
  };
  protoOf(IntProgressionIterator).x5 = function () {
    var value = this.n6_1;
    if (value === this.l6_1) {
      if (!this.m6_1)
        throw NoSuchElementException_init_$Create$();
      this.m6_1 = false;
    } else {
      this.n6_1 = this.n6_1 + this.k6_1 | 0;
    }
    return value;
  };
  function Companion_8() {
  }
  protoOf(Companion_8).o = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_8;
  function Companion_getInstance_8() {
    return Companion_instance_8;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.h6_1 = start;
    this.i6_1 = getProgressionLastElement(start, endInclusive, step);
    this.j6_1 = step;
  }
  protoOf(IntProgression).f = function () {
    return new IntProgressionIterator(this.h6_1, this.i6_1, this.j6_1);
  };
  protoOf(IntProgression).j = function () {
    return this.j6_1 > 0 ? this.h6_1 > this.i6_1 : this.h6_1 < this.i6_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.j() && other.j() || (this.h6_1 === other.h6_1 && this.i6_1 === other.i6_1 && this.j6_1 === other.j6_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.j() ? -1 : imul(31, imul(31, this.h6_1) + this.i6_1 | 0) + this.j6_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.j6_1 > 0 ? '' + this.h6_1 + '..' + this.i6_1 + ' step ' + this.j6_1 : '' + this.h6_1 + ' downTo ' + this.i6_1 + ' step ' + (-this.j6_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.e(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.e(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.l4(element.o6_1);
        else {
          _this__u8e3s4.e(toString_1(element));
        }
      }
    }
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$2, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$6 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$6, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function numberFormatError(input) {
    throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function contains(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (typeof other === 'string') {
      tmp = indexOf_0(_this__u8e3s4, other, VOID, ignoreCase) >= 0;
    } else {
      tmp = indexOf_1(_this__u8e3s4, other, 0, charSequenceLength(_this__u8e3s4), ignoreCase) >= 0;
    }
    return tmp;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function indexOf_0(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_1(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function indexOf_1(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_0(_this__u8e3s4)), coerceAtLeast_0(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.h6_1;
      var last_0 = indices.i6_1;
      var step = indices.j6_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.h6_1;
      var last_1 = indices.i6_1;
      var step_0 = indices.j6_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function Pair(first, second) {
    this.q5_1 = first;
    this.r5_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.q5_1) + ', ' + toString_0(this.r5_1) + ')';
  };
  protoOf(Pair).s5 = function () {
    return this.q5_1;
  };
  protoOf(Pair).t5 = function () {
    return this.r5_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.q5_1 == null ? 0 : hashCode_0(this.q5_1);
    result = imul(result, 31) + (this.r5_1 == null ? 0 : hashCode_0(this.r5_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.q5_1, other.q5_1))
      return false;
    if (!equals(this.r5_1, other.r5_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function get_WITH_CROWN() {
    _init_properties_Assets_kt__rcud7n();
    return WITH_CROWN;
  }
  var WITH_CROWN;
  function maskFile(card, foil) {
    _init_properties_Assets_kt__rcud7n();
    return foil.equals(Foil_GILDED_getInstance()) ? 'masks/art_deco_gilded.webp' : card.f7_1 && get_WITH_CROWN().p(card.u6_1) ? 'masks/' + card.u6_1 + '_legendary.webp' : 'masks/' + card.u6_1 + '.webp';
  }
  function patternFile(card, foil) {
    _init_properties_Assets_kt__rcud7n();
    var tmp;
    switch (foil.x_1) {
      case 20:
        tmp = 'patterns/dragonscale.webp';
        break;
      case 18:
        tmp = 'patterns/mana.webp';
        break;
      case 25:
      case 28:
      case 29:
      case 5:
      case 23:
      case 15:
      case 8:
        var tmp1_safe_receiver = card.h7_1;
        var tmp_0;
        if (tmp1_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_0 = 'patterns/' + tmp1_safe_receiver + '.webp';
        }

        tmp = tmp_0;
        break;
      default:
        tmp = null;
        break;
    }
    return tmp;
  }
  function regionsOf(card, foil, mask, width, height) {
    _init_properties_Assets_kt__rcud7n();
    if (foil.equals(Foil_GILDED_getInstance()))
      return gildedRegions(mask, width, height, card);
    var tmp0_safe_receiver = card.y6_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      addStamp(mask, width, height, tmp0_safe_receiver);
    }
    var tmp1_safe_receiver = card.x6_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      addPowerBox(mask, width, height, tmp1_safe_receiver);
    }
    var tmp2_safe_receiver = card.z6_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      addFaceMarks(mask, width, height, tmp2_safe_receiver);
    }
    return mask;
  }
  var properties_initialized_Assets_kt_d44cth;
  function _init_properties_Assets_kt__rcud7n() {
    if (!properties_initialized_Assets_kt_d44cth) {
      properties_initialized_Assets_kt_d44cth = true;
      WITH_CROWN = setOf_0(['m15', 'm15_extended', 'm15_extended_short', 'borderless', 'borderless_short']);
    }
  }
  function get_NO_STAR() {
    _init_properties_Card_kt__xhy0y8();
    return NO_STAR;
  }
  var NO_STAR;
  function get_SHOWS_IN_SCANS() {
    _init_properties_Card_kt__xhy0y8();
    return SHOWS_IN_SCANS;
  }
  var SHOWS_IN_SCANS;
  function get_PRINTED_MARKS() {
    _init_properties_Card_kt__xhy0y8();
    return PRINTED_MARKS;
  }
  var PRINTED_MARKS;
  function get_WITH_WATERMARK() {
    _init_properties_Card_kt__xhy0y8();
    return WITH_WATERMARK;
  }
  var WITH_WATERMARK;
  function get_FOIL_PATTERNS() {
    _init_properties_Card_kt__xhy0y8();
    return FOIL_PATTERNS;
  }
  var FOIL_PATTERNS;
  function get_GOLD_ETCHED() {
    _init_properties_Card_kt__xhy0y8();
    return GOLD_ETCHED;
  }
  var GOLD_ETCHED;
  function get_FROM_THE_VAULT() {
    _init_properties_Card_kt__xhy0y8();
    return FROM_THE_VAULT;
  }
  var FROM_THE_VAULT;
  function get_ORDINARY_LAYOUTS() {
    _init_properties_Card_kt__xhy0y8();
    return ORDINARY_LAYOUTS;
  }
  var ORDINARY_LAYOUTS;
  function get_TOKEN_LAYOUTS() {
    _init_properties_Card_kt__xhy0y8();
    return TOKEN_LAYOUTS;
  }
  var TOKEN_LAYOUTS;
  var Foil_NONE_instance;
  var Foil_TRADITIONAL_instance;
  var Foil_SURGE_instance;
  var Foil_GALAXY_instance;
  var Foil_ETCHED_instance;
  var Foil_METALLIC_INK_instance;
  var Foil_SILVER_instance;
  var Foil_OIL_SLICK_instance;
  var Foil_STEP_AND_COMPLEAT_instance;
  var Foil_HALO_instance;
  var Foil_CONFETTI_instance;
  var Foil_RIPPLE_instance;
  var Foil_FRACTURE_instance;
  var Foil_DOUBLE_RAINBOW_instance;
  var Foil_RAINBOW_instance;
  var Foil_TEXTURED_instance;
  var Foil_GILDED_instance;
  var Foil_NEON_INK_instance;
  var Foil_MANA_instance;
  var Foil_FIRST_PLACE_instance;
  var Foil_DRAGONSCALE_instance;
  var Foil_RAISED_instance;
  var Foil_SPOTS_instance;
  var Foil_METALLIC_LINES_instance;
  var Foil_EMBOSSED_instance;
  var Foil_INVISIBLE_INK_instance;
  var Foil_COSMIC_instance;
  var Foil_SINGULARITY_instance;
  var Foil_FACET_instance;
  var Foil_GOLD_instance;
  var Foil_DAZZLE_instance;
  var Foil_VAULT_instance;
  var Foil_METAL_CARD_instance;
  var Foil_AMPERSAND_instance;
  function values() {
    return [Foil_NONE_getInstance(), Foil_TRADITIONAL_getInstance(), Foil_SURGE_getInstance(), Foil_GALAXY_getInstance(), Foil_ETCHED_getInstance(), Foil_METALLIC_INK_getInstance(), Foil_SILVER_getInstance(), Foil_OIL_SLICK_getInstance(), Foil_STEP_AND_COMPLEAT_getInstance(), Foil_HALO_getInstance(), Foil_CONFETTI_getInstance(), Foil_RIPPLE_getInstance(), Foil_FRACTURE_getInstance(), Foil_DOUBLE_RAINBOW_getInstance(), Foil_RAINBOW_getInstance(), Foil_TEXTURED_getInstance(), Foil_GILDED_getInstance(), Foil_NEON_INK_getInstance(), Foil_MANA_getInstance(), Foil_FIRST_PLACE_getInstance(), Foil_DRAGONSCALE_getInstance(), Foil_RAISED_getInstance(), Foil_SPOTS_getInstance(), Foil_METALLIC_LINES_getInstance(), Foil_EMBOSSED_getInstance(), Foil_INVISIBLE_INK_getInstance(), Foil_COSMIC_getInstance(), Foil_SINGULARITY_getInstance(), Foil_FACET_getInstance(), Foil_GOLD_getInstance(), Foil_DAZZLE_getInstance(), Foil_VAULT_getInstance(), Foil_METAL_CARD_getInstance(), Foil_AMPERSAND_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var Foil_entriesInitialized;
  function Foil_initEntries() {
    if (Foil_entriesInitialized)
      return Unit_instance;
    Foil_entriesInitialized = true;
    Foil_NONE_instance = new Foil('NONE', 0, 0);
    Foil_TRADITIONAL_instance = new Foil('TRADITIONAL', 1, 1);
    Foil_SURGE_instance = new Foil('SURGE', 2, 2);
    Foil_GALAXY_instance = new Foil('GALAXY', 3, 3);
    Foil_ETCHED_instance = new Foil('ETCHED', 4, 4);
    Foil_METALLIC_INK_instance = new Foil('METALLIC_INK', 5, 5);
    Foil_SILVER_instance = new Foil('SILVER', 6, 6);
    Foil_OIL_SLICK_instance = new Foil('OIL_SLICK', 7, 7);
    Foil_STEP_AND_COMPLEAT_instance = new Foil('STEP_AND_COMPLEAT', 8, 8);
    Foil_HALO_instance = new Foil('HALO', 9, 9);
    Foil_CONFETTI_instance = new Foil('CONFETTI', 10, 10);
    Foil_RIPPLE_instance = new Foil('RIPPLE', 11, 11);
    Foil_FRACTURE_instance = new Foil('FRACTURE', 12, 12);
    Foil_DOUBLE_RAINBOW_instance = new Foil('DOUBLE_RAINBOW', 13, 13);
    Foil_RAINBOW_instance = new Foil('RAINBOW', 14, 14);
    Foil_TEXTURED_instance = new Foil('TEXTURED', 15, 15);
    Foil_GILDED_instance = new Foil('GILDED', 16, 16);
    Foil_NEON_INK_instance = new Foil('NEON_INK', 17, 17);
    Foil_MANA_instance = new Foil('MANA', 18, 18);
    Foil_FIRST_PLACE_instance = new Foil('FIRST_PLACE', 19, 19);
    Foil_DRAGONSCALE_instance = new Foil('DRAGONSCALE', 20, 20);
    Foil_RAISED_instance = new Foil('RAISED', 21, 21);
    Foil_SPOTS_instance = new Foil('SPOTS', 22, 22);
    Foil_METALLIC_LINES_instance = new Foil('METALLIC_LINES', 23, 23);
    Foil_EMBOSSED_instance = new Foil('EMBOSSED', 24, 24);
    Foil_INVISIBLE_INK_instance = new Foil('INVISIBLE_INK', 25, 25);
    Foil_COSMIC_instance = new Foil('COSMIC', 26, 26);
    Foil_SINGULARITY_instance = new Foil('SINGULARITY', 27, 27);
    Foil_FACET_instance = new Foil('FACET', 28, 28);
    Foil_GOLD_instance = new Foil('GOLD', 29, 29);
    Foil_DAZZLE_instance = new Foil('DAZZLE', 30, 30);
    Foil_VAULT_instance = new Foil('VAULT', 31, 31);
    Foil_METAL_CARD_instance = new Foil('METAL_CARD', 32, 32);
    Foil_AMPERSAND_instance = new Foil('AMPERSAND', 33, 33);
  }
  var $ENTRIES;
  function Foil(name, ordinal, shaderId) {
    Enum.call(this, name, ordinal);
    this.q7_1 = shaderId;
  }
  function Treatment(label, foil, scanned) {
    scanned = scanned === VOID ? false : scanned;
    this.r7_1 = label;
    this.s7_1 = foil;
    this.t7_1 = scanned;
  }
  protoOf(Treatment).toString = function () {
    return 'Treatment(label=' + this.r7_1 + ', foil=' + this.s7_1.toString() + ', scanned=' + this.t7_1 + ')';
  };
  protoOf(Treatment).hashCode = function () {
    var result = getStringHashCode(this.r7_1);
    result = imul(result, 31) + this.s7_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.t7_1) | 0;
    return result;
  };
  protoOf(Treatment).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Treatment))
      return false;
    if (!(this.r7_1 === other.r7_1))
      return false;
    if (!this.s7_1.equals(other.s7_1))
      return false;
    if (!(this.t7_1 === other.t7_1))
      return false;
    return true;
  };
  function Card(id, name, printing, imageUrl, previewUrl, mask, oldFoil, treatments, powerBox, stamp, faceMarks, serialPlate, foilStar, manaSymbols, plainTwin, legendary, crown, watermark, varnish, under, back, darkFoil, plainArt, oracleId, print) {
    powerBox = powerBox === VOID ? null : powerBox;
    stamp = stamp === VOID ? null : stamp;
    faceMarks = faceMarks === VOID ? null : faceMarks;
    serialPlate = serialPlate === VOID ? null : serialPlate;
    foilStar = foilStar === VOID ? null : foilStar;
    manaSymbols = manaSymbols === VOID ? 0 : manaSymbols;
    plainTwin = plainTwin === VOID ? null : plainTwin;
    legendary = legendary === VOID ? false : legendary;
    crown = crown === VOID ? false : crown;
    watermark = watermark === VOID ? null : watermark;
    varnish = varnish === VOID ? null : varnish;
    under = under === VOID ? null : under;
    back = back === VOID ? null : back;
    darkFoil = darkFoil === VOID ? false : darkFoil;
    plainArt = plainArt === VOID ? false : plainArt;
    oracleId = oracleId === VOID ? null : oracleId;
    print = print === VOID ? new Print() : print;
    this.p6_1 = id;
    this.q6_1 = name;
    this.r6_1 = printing;
    this.s6_1 = imageUrl;
    this.t6_1 = previewUrl;
    this.u6_1 = mask;
    this.v6_1 = oldFoil;
    this.w6_1 = treatments;
    this.x6_1 = powerBox;
    this.y6_1 = stamp;
    this.z6_1 = faceMarks;
    this.a7_1 = serialPlate;
    this.b7_1 = foilStar;
    this.c7_1 = manaSymbols;
    this.d7_1 = plainTwin;
    this.e7_1 = legendary;
    this.f7_1 = crown;
    this.g7_1 = watermark;
    this.h7_1 = varnish;
    this.i7_1 = under;
    this.j7_1 = back;
    this.k7_1 = darkFoil;
    this.l7_1 = plainArt;
    this.m7_1 = oracleId;
    this.n7_1 = print;
  }
  protoOf(Card).u7 = function (mask) {
    var tmp = this.n7_1.x7_1 ? powerBox(mask, this.n7_1.w7_1) : null;
    var tmp_0 = faceMarks(mask, this.n7_1);
    var tmp_1;
    var tmp_2;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = this.n7_1.y7_1;
    if (charSequenceLength(this_0) > 0) {
      tmp_2 = get_WITH_WATERMARK().p(mask);
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp_1 = this.n7_1.y7_1 + '_' + this.n7_1.w7_1;
    } else {
      tmp_1 = null;
    }
    return this.b8(VOID, VOID, VOID, VOID, VOID, mask, VOID, VOID, tmp, VOID, tmp_0, VOID, VOID, VOID, VOID, VOID, VOID, tmp_1);
  };
  protoOf(Card).c8 = function (foil, clean) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = this.b7_1;
    var tmp;
    var tmp_0;
    if (!get_NO_STAR().p(foil)) {
      var tmp_1;
      if (clean) {
        tmp_1 = true;
      } else {
        var tmp0 = this.w6_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_2;
          if (isInterface(tmp0, Collection)) {
            tmp_2 = tmp0.j();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.f();
          while (_iterator__ex2g4s.g()) {
            var element = _iterator__ex2g4s.h();
            if (element.s7_1.equals(Foil_NONE_getInstance())) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
          tmp$ret$0 = false;
        }
        tmp_1 = tmp$ret$0;
      }
      tmp_0 = tmp_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  };
  protoOf(Card).d8 = function (image, width, height) {
    var tmp;
    var tmp0 = get_FAMILIES();
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var key = this.u6_1;
    if ((isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).t(key)) {
      tmp = this.u7(fitMask(this.u6_1, image, width, height));
    } else {
      tmp = this;
    }
    return tmp;
  };
  protoOf(Card).e8 = function (id, name, printing, imageUrl, previewUrl, mask, oldFoil, treatments, powerBox, stamp, faceMarks, serialPlate, foilStar, manaSymbols, plainTwin, legendary, crown, watermark, varnish, under, back, darkFoil, plainArt, oracleId, print) {
    return new Card(id, name, printing, imageUrl, previewUrl, mask, oldFoil, treatments, powerBox, stamp, faceMarks, serialPlate, foilStar, manaSymbols, plainTwin, legendary, crown, watermark, varnish, under, back, darkFoil, plainArt, oracleId, print);
  };
  protoOf(Card).b8 = function (id, name, printing, imageUrl, previewUrl, mask, oldFoil, treatments, powerBox, stamp, faceMarks, serialPlate, foilStar, manaSymbols, plainTwin, legendary, crown, watermark, varnish, under, back, darkFoil, plainArt, oracleId, print, $super) {
    id = id === VOID ? this.p6_1 : id;
    name = name === VOID ? this.q6_1 : name;
    printing = printing === VOID ? this.r6_1 : printing;
    imageUrl = imageUrl === VOID ? this.s6_1 : imageUrl;
    previewUrl = previewUrl === VOID ? this.t6_1 : previewUrl;
    mask = mask === VOID ? this.u6_1 : mask;
    oldFoil = oldFoil === VOID ? this.v6_1 : oldFoil;
    treatments = treatments === VOID ? this.w6_1 : treatments;
    powerBox = powerBox === VOID ? this.x6_1 : powerBox;
    stamp = stamp === VOID ? this.y6_1 : stamp;
    faceMarks = faceMarks === VOID ? this.z6_1 : faceMarks;
    serialPlate = serialPlate === VOID ? this.a7_1 : serialPlate;
    foilStar = foilStar === VOID ? this.b7_1 : foilStar;
    manaSymbols = manaSymbols === VOID ? this.c7_1 : manaSymbols;
    plainTwin = plainTwin === VOID ? this.d7_1 : plainTwin;
    legendary = legendary === VOID ? this.e7_1 : legendary;
    crown = crown === VOID ? this.f7_1 : crown;
    watermark = watermark === VOID ? this.g7_1 : watermark;
    varnish = varnish === VOID ? this.h7_1 : varnish;
    under = under === VOID ? this.i7_1 : under;
    back = back === VOID ? this.j7_1 : back;
    darkFoil = darkFoil === VOID ? this.k7_1 : darkFoil;
    plainArt = plainArt === VOID ? this.l7_1 : plainArt;
    oracleId = oracleId === VOID ? this.m7_1 : oracleId;
    print = print === VOID ? this.n7_1 : print;
    return $super === VOID ? this.e8(id, name, printing, imageUrl, previewUrl, mask, oldFoil, treatments, powerBox, stamp, faceMarks, serialPlate, foilStar, manaSymbols, plainTwin, legendary, crown, watermark, varnish, under, back, darkFoil, plainArt, oracleId, print) : $super.e8.call(this, id, name, printing, imageUrl, previewUrl, mask, oldFoil, treatments, powerBox, stamp, faceMarks, serialPlate, foilStar, manaSymbols, plainTwin, legendary, crown, watermark, varnish, under, back, darkFoil, plainArt, oracleId, print);
  };
  protoOf(Card).toString = function () {
    return 'Card(id=' + this.p6_1 + ', name=' + this.q6_1 + ', printing=' + this.r6_1 + ', imageUrl=' + this.s6_1 + ', previewUrl=' + this.t6_1 + ', mask=' + this.u6_1 + ', oldFoil=' + this.v6_1 + ', treatments=' + toString_1(this.w6_1) + ', powerBox=' + toString_0(this.x6_1) + ', stamp=' + toString_0(this.y6_1) + ', faceMarks=' + toString_0(this.z6_1) + ', serialPlate=' + toString_0(this.a7_1) + ', foilStar=' + toString_0(this.b7_1) + ', manaSymbols=' + this.c7_1 + ', plainTwin=' + toString_0(this.d7_1) + ', legendary=' + this.e7_1 + ', crown=' + this.f7_1 + ', watermark=' + this.g7_1 + ', varnish=' + this.h7_1 + ', under=' + toString_0(this.i7_1) + ', back=' + toString_0(this.j7_1) + ', darkFoil=' + this.k7_1 + ', plainArt=' + this.l7_1 + ', oracleId=' + this.m7_1 + ', print=' + this.n7_1.toString() + ')';
  };
  protoOf(Card).hashCode = function () {
    var result = getStringHashCode(this.p6_1);
    result = imul(result, 31) + getStringHashCode(this.q6_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.r6_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.s6_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.t6_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.u6_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.v6_1) | 0;
    result = imul(result, 31) + hashCode_0(this.w6_1) | 0;
    result = imul(result, 31) + (this.x6_1 == null ? 0 : this.x6_1.hashCode()) | 0;
    result = imul(result, 31) + (this.y6_1 == null ? 0 : this.y6_1.hashCode()) | 0;
    result = imul(result, 31) + (this.z6_1 == null ? 0 : this.z6_1.hashCode()) | 0;
    result = imul(result, 31) + (this.a7_1 == null ? 0 : this.a7_1.hashCode()) | 0;
    result = imul(result, 31) + (this.b7_1 == null ? 0 : this.b7_1.hashCode()) | 0;
    result = imul(result, 31) + this.c7_1 | 0;
    result = imul(result, 31) + (this.d7_1 == null ? 0 : this.d7_1.hashCode()) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.e7_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.f7_1) | 0;
    result = imul(result, 31) + (this.g7_1 == null ? 0 : getStringHashCode(this.g7_1)) | 0;
    result = imul(result, 31) + (this.h7_1 == null ? 0 : getStringHashCode(this.h7_1)) | 0;
    result = imul(result, 31) + (this.i7_1 == null ? 0 : this.i7_1.hashCode()) | 0;
    result = imul(result, 31) + (this.j7_1 == null ? 0 : this.j7_1.hashCode()) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.k7_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.l7_1) | 0;
    result = imul(result, 31) + (this.m7_1 == null ? 0 : getStringHashCode(this.m7_1)) | 0;
    result = imul(result, 31) + this.n7_1.hashCode() | 0;
    return result;
  };
  protoOf(Card).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Card))
      return false;
    if (!(this.p6_1 === other.p6_1))
      return false;
    if (!(this.q6_1 === other.q6_1))
      return false;
    if (!(this.r6_1 === other.r6_1))
      return false;
    if (!(this.s6_1 === other.s6_1))
      return false;
    if (!(this.t6_1 === other.t6_1))
      return false;
    if (!(this.u6_1 === other.u6_1))
      return false;
    if (!(this.v6_1 === other.v6_1))
      return false;
    if (!equals(this.w6_1, other.w6_1))
      return false;
    if (!equals(this.x6_1, other.x6_1))
      return false;
    if (!equals(this.y6_1, other.y6_1))
      return false;
    if (!equals(this.z6_1, other.z6_1))
      return false;
    if (!equals(this.a7_1, other.a7_1))
      return false;
    if (!equals(this.b7_1, other.b7_1))
      return false;
    if (!(this.c7_1 === other.c7_1))
      return false;
    if (!equals(this.d7_1, other.d7_1))
      return false;
    if (!(this.e7_1 === other.e7_1))
      return false;
    if (!(this.f7_1 === other.f7_1))
      return false;
    if (!(this.g7_1 == other.g7_1))
      return false;
    if (!(this.h7_1 == other.h7_1))
      return false;
    if (!equals(this.i7_1, other.i7_1))
      return false;
    if (!equals(this.j7_1, other.j7_1))
      return false;
    if (!(this.k7_1 === other.k7_1))
      return false;
    if (!(this.l7_1 === other.l7_1))
      return false;
    if (!(this.m7_1 == other.m7_1))
      return false;
    if (!this.n7_1.equals(other.n7_1))
      return false;
    return true;
  };
  function Print(layout, frame, hasPower, watermark, back, iconOnRight) {
    layout = layout === VOID ? '' : layout;
    frame = frame === VOID ? '' : frame;
    hasPower = hasPower === VOID ? false : hasPower;
    watermark = watermark === VOID ? '' : watermark;
    back = back === VOID ? false : back;
    iconOnRight = iconOnRight === VOID ? false : iconOnRight;
    this.v7_1 = layout;
    this.w7_1 = frame;
    this.x7_1 = hasPower;
    this.y7_1 = watermark;
    this.z7_1 = back;
    this.a8_1 = iconOnRight;
  }
  protoOf(Print).toString = function () {
    return 'Print(layout=' + this.v7_1 + ', frame=' + this.w7_1 + ', hasPower=' + this.x7_1 + ', watermark=' + this.y7_1 + ', back=' + this.z7_1 + ', iconOnRight=' + this.a8_1 + ')';
  };
  protoOf(Print).hashCode = function () {
    var result = getStringHashCode(this.v7_1);
    result = imul(result, 31) + getStringHashCode(this.w7_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.x7_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.y7_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.z7_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.a8_1) | 0;
    return result;
  };
  protoOf(Print).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Print))
      return false;
    if (!(this.v7_1 === other.v7_1))
      return false;
    if (!(this.w7_1 === other.w7_1))
      return false;
    if (!(this.x7_1 === other.x7_1))
      return false;
    if (!(this.y7_1 === other.y7_1))
      return false;
    if (!(this.z7_1 === other.z7_1))
      return false;
    if (!(this.a8_1 === other.a8_1))
      return false;
    return true;
  };
  function PlainTwin(set, look, silverBorder, back) {
    silverBorder = silverBorder === VOID ? false : silverBorder;
    back = back === VOID ? false : back;
    this.f8_1 = set;
    this.g8_1 = look;
    this.h8_1 = silverBorder;
    this.i8_1 = back;
  }
  protoOf(PlainTwin).toString = function () {
    return 'PlainTwin(set=' + this.f8_1 + ', look=' + this.g8_1.toString() + ', silverBorder=' + this.h8_1 + ', back=' + this.i8_1 + ')';
  };
  protoOf(PlainTwin).hashCode = function () {
    var result = getStringHashCode(this.f8_1);
    result = imul(result, 31) + this.g8_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.h8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.i8_1) | 0;
    return result;
  };
  protoOf(PlainTwin).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PlainTwin))
      return false;
    if (!(this.f8_1 === other.f8_1))
      return false;
    if (!this.g8_1.equals(other.g8_1))
      return false;
    if (!(this.h8_1 === other.h8_1))
      return false;
    if (!(this.i8_1 === other.i8_1))
      return false;
    return true;
  };
  function matches$rest(_this__u8e3s4, showcase) {
    return minus(minus(_this__u8e3s4.m8_1, 'showcase'), showcase ? 'inverted' : '');
  }
  function Look(art, border, frame, effects) {
    this.j8_1 = art;
    this.k8_1 = border;
    this.l8_1 = frame;
    this.m8_1 = effects;
  }
  protoOf(Look).n8 = function (other) {
    var showcase = this.m8_1.p('showcase') && other.m8_1.p('showcase');
    return this.j8_1 === other.j8_1 && this.k8_1 === other.k8_1 && this.l8_1 === other.l8_1 && equals(matches$rest(this, showcase), matches$rest(other, showcase));
  };
  protoOf(Look).o8 = function (art, border, frame, effects) {
    return new Look(art, border, frame, effects);
  };
  protoOf(Look).p8 = function (art, border, frame, effects, $super) {
    art = art === VOID ? this.j8_1 : art;
    border = border === VOID ? this.k8_1 : border;
    frame = frame === VOID ? this.l8_1 : frame;
    effects = effects === VOID ? this.m8_1 : effects;
    return $super === VOID ? this.o8(art, border, frame, effects) : $super.o8.call(this, art, border, frame, effects);
  };
  protoOf(Look).toString = function () {
    return 'Look(art=' + this.j8_1 + ', border=' + this.k8_1 + ', frame=' + this.l8_1 + ', effects=' + toString_1(this.m8_1) + ')';
  };
  protoOf(Look).hashCode = function () {
    var result = getStringHashCode(this.j8_1);
    result = imul(result, 31) + getStringHashCode(this.k8_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.l8_1) | 0;
    result = imul(result, 31) + hashCode_0(this.m8_1) | 0;
    return result;
  };
  protoOf(Look).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Look))
      return false;
    if (!(this.j8_1 === other.j8_1))
      return false;
    if (!(this.k8_1 === other.k8_1))
      return false;
    if (!(this.l8_1 === other.l8_1))
      return false;
    if (!equals(this.m8_1, other.m8_1))
      return false;
    return true;
  };
  function look(json) {
    _init_properties_Card_kt__xhy0y8();
    // Inline function 'kotlin.text.ifEmpty' call
    var this_0 = textOf(json, firstOrNull(json.q8('card_faces')), 'illustration_id');
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_0) === 0) {
      return null;
    } else {
      tmp = this_0;
    }
    var art = tmp;
    return new Look(art, json.r8('border_color'), json.r8('frame'), toSet_0(json.s8('frame_effects')));
  }
  function plainTwin(json, treatments, back) {
    _init_properties_Card_kt__xhy0y8();
    var tmp;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp_0;
      if (isInterface(treatments, Collection)) {
        tmp_0 = treatments.j();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = treatments.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (get_SHOWS_IN_SCANS().p(element.s7_1)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0) {
      tmp = true;
    } else {
      var tmp$ret$2;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_1;
        if (isInterface(treatments, Collection)) {
          tmp_1 = treatments.j();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$2 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_0 = treatments.f();
        while (_iterator__ex2g4s_0.g()) {
          var element_0 = _iterator__ex2g4s_0.h();
          if (element_0.s7_1.equals(Foil_NONE_getInstance())) {
            tmp$ret$2 = true;
            break $l$block_2;
          }
        }
        tmp$ret$2 = false;
      }
      tmp = tmp$ret$2;
    }
    if (tmp)
      return null;
    var tmp0_elvis_lhs = look(json);
    var tmp_2;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_2 = tmp0_elvis_lhs;
    }
    var look_0 = tmp_2;
    var silver = look_0.k8_1 === 'white' && look_0.l8_1 === '2015';
    // Inline function 'kotlin.let' call
    var it = json.r8('set');
    var set = it === 'pafr' ? 'afr' : it;
    return new PlainTwin(set, silver ? look_0.p8(VOID, 'black') : look_0, silver, back);
  }
  function SpecialFrames(sets) {
    this.t8_1 = sets;
  }
  protoOf(SpecialFrames).u8 = function (set, number, borderless) {
    var tmp0_elvis_lhs = this.t8_1.v8(set);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var frames = tmp;
    var tmp1_safe_receiver = frames.v8('numbers');
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.r8(number);
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_1;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(tmp2_safe_receiver) === 0) {
        tmp_1 = null;
      } else {
        tmp_1 = tmp2_safe_receiver;
      }
      tmp_0 = tmp_1;
    }
    var tmp3_elvis_lhs = tmp_0;
    var tmp_2;
    if (tmp3_elvis_lhs == null) {
      // Inline function 'kotlin.text.ifEmpty' call
      var this_0 = frames.r8(borderless ? 'borderless' : 'bordered');
      var tmp_3;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(this_0) === 0) {
        tmp_3 = null;
      } else {
        tmp_3 = this_0;
      }
      tmp_2 = tmp_3;
    } else {
      tmp_2 = tmp3_elvis_lhs;
    }
    return tmp_2;
  };
  protoOf(SpecialFrames).w8 = function (set, number) {
    var tmp0_safe_receiver = this.t8_1.v8(set);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.v8('serial');
    var tmp;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var plates = tmp;
    // Inline function 'kotlin.collections.ifEmpty' call
    var this_0 = plates.s8(number);
    var tmp_0;
    if (this_0.j()) {
      tmp_0 = plates.s8('all');
    } else {
      tmp_0 = this_0;
    }
    // Inline function 'kotlin.collections.ifEmpty' call
    var this_1 = tmp_0;
    var tmp_1;
    if (this_1.j()) {
      return null;
    } else {
      tmp_1 = this_1;
    }
    // Inline function 'kotlin.collections.map' call
    var this_2 = tmp_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s = this_2.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$3 = toInt(item);
      destination.d(tmp$ret$3);
    }
    // Inline function 'kotlin.collections.component1' call
    var left = destination.i(0);
    // Inline function 'kotlin.collections.component2' call
    var top = destination.i(1);
    // Inline function 'kotlin.collections.component3' call
    var width = destination.i(2);
    // Inline function 'kotlin.collections.component4' call
    var height = destination.i(3);
    return new SerialPlate(left, top, width, height, set === 'fin');
  };
  function parseCard(json, frames, back) {
    back = back === VOID ? false : back;
    _init_properties_Card_kt__xhy0y8();
    var face = getOrNull_0(json.q8('card_faces'), back ? 1 : 0);
    var tmp0_elvis_lhs = json.v8('image_uris');
    var tmp;
    if (tmp0_elvis_lhs == null) {
      tmp = face == null ? null : face.v8('image_uris');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp2_elvis_lhs = tmp;
    var tmp_0;
    if (tmp2_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp2_elvis_lhs;
    }
    var images = tmp_0;
    var set = json.r8('set');
    var released = json.r8('released_at');
    var mask = chooseMask(json, face, frames);
    var tmp_1;
    if (json.x8('power')) {
      tmp_1 = true;
    } else {
      tmp_1 = (face == null ? null : face.x8('power')) === true;
    }
    var hasPower = tmp_1;
    var usualPlace = !setOf_0(['split', 'flip']).p(json.r8('layout')) && (!json.y8('textless') || mask === 'textless_arched' || mask === 'future_textless');
    var treatments_0 = treatments(json, mask);
    var tmp_2;
    if (set === 'purl') {
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(treatments_0, Collection)) {
          tmp_3 = treatments_0.j();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = treatments_0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (element.s7_1.equals(Foil_METAL_CARD_getInstance())) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp_2 = tmp$ret$0;
    } else {
      tmp_2 = false;
    }
    var metal = tmp_2;
    var number = json.r8('collector_number');
    var frame = json.r8('frame');
    var legendary = contains(textOf(json, face, 'type_line'), 'Legendary');
    var tmp7_id = json.r8('id') + (back ? '-back' : '');
    var tmp8_name = json.r8('name');
    var tmp9_printing = json.r8('set_name') + ' #' + number + ' (' + take_0(released, 4) + ')';
    var tmp10_imageUrl = metal ? pictureOf('mh3', number, 'large', back) : images.r8('large');
    var tmp11_previewUrl = metal ? pictureOf('mh3', number, 'normal', back) : images.r8('normal');
    var tmp12_oldFoil = compareTo(released, '2003-07-28') < 0 && (frame === '1993' || frame === '1997');
    var tmp13_stamp = back || mask === 'textless_arched' ? null : stamp(json.r8('security_stamp'), frame);
    var tmp14_serialPlate = back || !json.s8('promo_types').p('serialized') ? null : frames.w8(set, number);
    // Inline function 'kotlin.text.count' call
    var count = 0;
    var indexedObject = textOf(json, face, 'mana_cost');
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(indexedObject)) {
      var element_0 = charSequenceGet(indexedObject, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (element_0 === _Char___init__impl__6a9atx(123)) {
        count = count + 1 | 0;
      }
    }
    var tmp15_manaSymbols = count;
    var tmp16_foilStar = foilStar(set, number, released, mask, json.s8('finishes'));
    var tmp17_plainTwin = plainTwin(json, treatments_0, back);
    var tmp18_crown = legendary && json.s8('frame_effects').p('legendary');
    var tmp4_safe_receiver = varnish(json, treatments_0);
    var tmp_4;
    if (tmp4_safe_receiver == null) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.takeUnless' call
      var tmp_5;
      if (!(back && startsWith(tmp4_safe_receiver, 'ribs/'))) {
        tmp_5 = tmp4_safe_receiver;
      } else {
        tmp_5 = null;
      }
      tmp_4 = tmp_5;
    }
    var tmp19_varnish = tmp_4;
    var tmp_6;
    var tmp_7;
    if (back) {
      tmp_7 = true;
    } else {
      var tmp5_safe_receiver = getOrNull_0(json.q8('card_faces'), 1);
      tmp_7 = !((tmp5_safe_receiver == null ? null : tmp5_safe_receiver.x8('image_uris')) === true);
    }
    if (tmp_7) {
      tmp_6 = null;
    } else {
      tmp_6 = parseCard(json, frames, true);
    }
    var tmp20_back = tmp_6;
    var tmp21_darkFoil = compareTo(released, '2007-05-04') >= 0 && compareTo(released, '2008-07-25') < 0;
    var tmp22_plainArt = frame === '1997';
    // Inline function 'kotlin.text.ifEmpty' call
    var this_0 = json.r8('oracle_id');
    var tmp_8;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_0) === 0) {
      tmp_8 = face == null ? null : face.r8('oracle_id');
    } else {
      tmp_8 = this_0;
    }
    var tmp6_safe_receiver = tmp_8;
    var tmp_9;
    if (tmp6_safe_receiver == null) {
      tmp_9 = null;
    } else {
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_10;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(tmp6_safe_receiver) === 0) {
        tmp_10 = null;
      } else {
        tmp_10 = tmp6_safe_receiver;
      }
      tmp_9 = tmp_10;
    }
    var tmp23_oracleId = tmp_9;
    var tmp_11 = json.r8('layout');
    var tmp_12 = hasPower && usualPlace;
    var tmp_13 = textOf(json, face, 'watermark');
    var tmp_14;
    if (back) {
      var tmp0 = json.s8('frame_effects');
      var tmp$ret$12;
      $l$block_2: {
        // Inline function 'kotlin.collections.none' call
        var tmp_15;
        if (isInterface(tmp0, Collection)) {
          tmp_15 = tmp0.j();
        } else {
          tmp_15 = false;
        }
        if (tmp_15) {
          tmp$ret$12 = true;
          break $l$block_2;
        }
        var _iterator__ex2g4s_0 = tmp0.f();
        while (_iterator__ex2g4s_0.g()) {
          var element_1 = _iterator__ex2g4s_0.h();
          if (endsWith(element_1, 'dfc') && !(element_1 === 'convertdfc')) {
            tmp$ret$12 = false;
            break $l$block_2;
          }
        }
        tmp$ret$12 = true;
      }
      tmp_14 = tmp$ret$12;
    } else {
      tmp_14 = false;
    }
    var tmp24_print = new Print(tmp_11, frame, tmp_12, tmp_13, back, tmp_14);
    var card = (new Card(tmp7_id, tmp8_name, tmp9_printing, tmp10_imageUrl, tmp11_previewUrl, mask, tmp12_oldFoil, treatments_0, VOID, tmp13_stamp, VOID, tmp14_serialPlate, tmp16_foilStar, tmp15_manaSymbols, tmp17_plainTwin, legendary, tmp18_crown, VOID, tmp19_varnish, VOID, tmp20_back, tmp21_darkFoil, tmp22_plainArt, tmp23_oracleId, tmp24_print)).u7(mask);
    if (!(set === 'sld') || !(number === '670'))
      return card;
    return card.b8(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, card.b8(card.p6_1 + '-under', VOID, VOID, pictureOf('sld', '669', 'large'), VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 'gold_sld_669'));
  }
  function textOf(json, face, name) {
    _init_properties_Card_kt__xhy0y8();
    var tmp1_safe_receiver = face == null ? null : face.r8(name);
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_0;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(tmp1_safe_receiver) === 0) {
        tmp_0 = null;
      } else {
        tmp_0 = tmp1_safe_receiver;
      }
      tmp = tmp_0;
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? json.r8(name) : tmp2_elvis_lhs;
  }
  function varnish(json, treatments) {
    _init_properties_Card_kt__xhy0y8();
    var set = json.r8('set');
    var card = set + '_' + json.r8('collector_number');
    var tmp;
    if (set === 'sta') {
      tmp = 'archive/' + card;
    } else {
      if (varnish$has(treatments, Foil_EMBOSSED_getInstance()) || varnish$has(treatments, Foil_AMPERSAND_getInstance())) {
        tmp = 'embossed_' + set;
      } else {
        if (varnish$has(treatments, Foil_INVISIBLE_INK_getInstance())) {
          tmp = 'ink/' + card;
        } else {
          if (varnish$has(treatments, Foil_TEXTURED_getInstance())) {
            tmp = 'ribs/' + card;
          } else {
            if (varnish$has(treatments, Foil_FACET_getInstance())) {
              tmp = 'facet/' + card;
            } else {
              if (varnish$has(treatments, Foil_STEP_AND_COMPLEAT_getInstance()) && get_PRINTED_MARKS().p(card)) {
                tmp = 'marks/' + card;
              } else {
                var tmp0 = json.s8('promo_types');
                var tmp$ret$0;
                $l$block_0: {
                  // Inline function 'kotlin.collections.any' call
                  var tmp_0;
                  if (isInterface(tmp0, Collection)) {
                    tmp_0 = tmp0.j();
                  } else {
                    tmp_0 = false;
                  }
                  if (tmp_0) {
                    tmp$ret$0 = false;
                    break $l$block_0;
                  }
                  var _iterator__ex2g4s = tmp0.f();
                  while (_iterator__ex2g4s.g()) {
                    var element = _iterator__ex2g4s.h();
                    if (element === 'gleaminggold' || element === 'glossy') {
                      tmp$ret$0 = true;
                      break $l$block_0;
                    }
                  }
                  tmp$ret$0 = false;
                }
                if (tmp$ret$0) {
                  tmp = 'gold_' + card;
                } else {
                  tmp = null;
                }
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function pictureOf(set, number, size, back) {
    back = back === VOID ? false : back;
    _init_properties_Card_kt__xhy0y8();
    return 'https://api.scryfall.com/cards/' + set + '/' + number + '?format=image&version=' + size + (back ? '&face=back' : '');
  }
  function plainPicture(found, twin) {
    _init_properties_Card_kt__xhy0y8();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = found.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp;
      var tmp0_safe_receiver = look(element);
      if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.n8(twin.g8_1)) === true) {
        tmp = !hasPattern(element);
      } else {
        tmp = false;
      }
      if (tmp) {
        destination.d(element);
      }
    }
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = destination.f();
      if (!iterator.g()) {
        tmp$ret$3 = null;
        break $l$block_0;
      }
      var maxElem = iterator.h();
      if (!iterator.g()) {
        tmp$ret$3 = maxElem;
        break $l$block_0;
      }
      var it = maxElem;
      var tmp_0;
      var tmp0_safe_receiver_0 = look(it);
      if (equals(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.m8_1, twin.g8_1.m8_1)) {
        tmp_0 = 2;
      } else {
        tmp_0 = 0;
      }
      var maxValue = tmp_0 + (it.s8('finishes').p('nonfoil') ? 1 : 0) | 0;
      do {
        var e = iterator.h();
        var tmp_1;
        var tmp0_safe_receiver_1 = look(e);
        if (equals(tmp0_safe_receiver_1 == null ? null : tmp0_safe_receiver_1.m8_1, twin.g8_1.m8_1)) {
          tmp_1 = 2;
        } else {
          tmp_1 = 0;
        }
        var v = tmp_1 + (e.s8('finishes').p('nonfoil') ? 1 : 0) | 0;
        if (compareTo(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.g());
      tmp$ret$3 = maxElem;
    }
    var tmp0_safe_receiver_2 = tmp$ret$3;
    var tmp_2;
    if (tmp0_safe_receiver_2 == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_elvis_lhs = tmp0_safe_receiver_2.v8('image_uris');
      var tmp_3;
      if (tmp0_elvis_lhs == null) {
        var tmp1_safe_receiver = getOrNull_0(tmp0_safe_receiver_2.q8('card_faces'), twin.i8_1 ? 1 : 0);
        tmp_3 = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.v8('image_uris');
      } else {
        tmp_3 = tmp0_elvis_lhs;
      }
      tmp_2 = tmp_3;
    }
    var tmp1_safe_receiver_0 = tmp_2;
    var tmp2_safe_receiver = tmp1_safe_receiver_0 == null ? null : tmp1_safe_receiver_0.r8('large');
    var tmp_4;
    if (tmp2_safe_receiver == null) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_5;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(tmp2_safe_receiver) === 0) {
        tmp_5 = null;
      } else {
        tmp_5 = tmp2_safe_receiver;
      }
      tmp_4 = tmp_5;
    }
    return tmp_4;
  }
  function hasPattern(json) {
    _init_properties_Card_kt__xhy0y8();
    var tmp0 = json.s8('promo_types');
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.j();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        // Inline function 'kotlin.collections.contains' call
        // Inline function 'kotlin.collections.containsKey' call
        var this_0 = get_FOIL_PATTERNS();
        if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).t(element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function treatments(json, mask) {
    _init_properties_Card_kt__xhy0y8();
    var set = json.r8('set');
    var number = json.r8('collector_number');
    var released = json.r8('released_at');
    var finishes = json.s8('finishes');
    var promos = json.s8('promo_types');
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    if (finishes.p('etched')) {
      if (set === 'sta') {
        var ink = startsWith(mask, 'archive_ja_') ? Foil_METALLIC_LINES_getInstance() : Foil_METALLIC_INK_getInstance();
        this_0.d(new Treatment('Metallic ink (etched)', ink));
      } else if (set === 'sld' && get_GOLD_ETCHED().p(number)) {
        this_0.d(new Treatment('Gold etched foil', Foil_GOLD_getInstance()));
      } else {
        this_0.d(new Treatment('Etched foil', Foil_ETCHED_getInstance()));
      }
    }
    if (finishes.p('foil')) {
      var tmp;
      if (set === 'dbl') {
        tmp = new Treatment('Silverscreen foil', Foil_SILVER_getInstance());
      } else {
        if (promos.p('release') && compareTo(released, '2005-01-01') >= 0 && compareTo(released, '2008-10-03') < 0) {
          tmp = new Treatment('Surge foil', Foil_SURGE_getInstance());
        } else {
          if (set === 'sld' && number === '365') {
            tmp = new Treatment('Silver foil', Foil_SILVER_getInstance());
          } else {
            // Inline function 'kotlin.text.matches' call
            if (get_FROM_THE_VAULT().f5(set)) {
              tmp = new Treatment('From the Vault foil', Foil_VAULT_getInstance());
            } else {
              if (mask === 'woodland') {
                tmp = new Treatment('Foil', Foil_SPOTS_getInstance());
              } else {
                tmp = new Treatment('Foil', Foil_TRADITIONAL_getInstance());
              }
            }
          }
        }
      }
      var usual = tmp;
      var tmp0 = get_FOIL_PATTERNS().v();
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (promos.p(element.r())) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_safe_receiver = tmp$ret$2;
      var pattern = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.s();
      var tmp_0;
      var tmp_1;
      if (set === 'pafr') {
        tmp_1 = equals(pattern == null ? null : pattern.s7_1, Foil_EMBOSSED_getInstance());
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = new Treatment('Ampersand foil', Foil_AMPERSAND_getInstance());
      } else {
        tmp_0 = pattern == null ? usual : pattern;
      }
      this_0.d(tmp_0);
    }
    if (finishes.p('nonfoil')) {
      this_0.d(new Treatment('Nonfoil', Foil_NONE_getInstance()));
    }
    return this_0.h2();
  }
  function chooseMask(json, face, frames) {
    _init_properties_Card_kt__xhy0y8();
    var set = json.r8('set');
    var frame = json.r8('frame');
    var effects = json.s8('frame_effects');
    var type = textOf(json, face, 'type_line');
    var borderless = json.r8('border_color') === 'borderless';
    var extended = effects.p('extendedart');
    var wholeCard = borderless ? 'full_bleed' : 'full_art';
    var layout = json.r8('layout');
    if (set === 'sta' || set === 'soa')
      return archiveMask(json, set);
    if (json.s8('promo_types').p('japanshowcase'))
      return 'japan_showcase';
    if (effects.p('showcase')) {
      var special = frames.u8(set, json.r8('collector_number'), borderless);
      if (special === 'viking' && contains(type, 'Planeswalker'))
        return 'viking_planeswalker';
      if (!(special == null) && !(special === 'plain'))
        return special;
    }
    return frame === '2015' && layout === 'flip' ? contains(type, 'Token') ? 'token_roles' : wholeCard : frame === '2015' && get_TOKEN_LAYOUTS().p(layout) ? borderless ? 'token_borderless' : contains(type, 'Emblem') ? 'emblem' : compareTo(json.r8('released_at'), '2019-10-04') < 0 ? 'token_arched' : 'token' : json.y8('textless') && !borderless && !contains(type, 'Land') && (frame === '2003' || layout === 'prepare') ? 'textless_arched' : frame === 'future' && json.y8('textless') ? 'future_textless' : json.y8('full_art') || json.y8('textless') ? contains(type, 'Land') ? wholeCard + '_land' : json.y8('textless') ? wholeCard : wholeCard + '_text' : set === 'exp' || set === 'zne' ? 'expedition' : layout === 'split' && !borderless ? contains(type, 'Room') ? 'room' : json.s8('keywords').p('Aftermath') ? 'aftermath' : setOf_0(['1997', '2003', '2015']).p(frame) ? 'split_' + frame : wholeCard : layout === 'flip' && frame === '2003' && !borderless ? 'flip_2003' : layout === 'saga' || (layout === 'transform' && contains(type, 'Saga')) ? extended ? wholeCard : borderless ? 'sagas_borderless' : 'sagas' : (layout === 'class' || layout === 'case') && !borderless && !extended ? 'class' : contains(type, 'Battle') ? borderless ? wholeCard : 'battle' : !get_ORDINARY_LAYOUTS().p(layout) ? wholeCard : contains(type, 'Planeswalker') && frame === '2003' ? 'planeswalker_2003' : contains(type, 'Planeswalker') && frame === '2015' ? borderless || extended ? 'planeswalkers_borderless' : 'planeswalkers' : effects.p('compasslanddfc') && contains(type, 'Land') ? 'map' : borderless ? frame === '2015' ? 'borderless_text' : wholeCard : frame === '1993' ? 'classic_1993' : frame === '1997' ? 'classic_1997' : frame === '2003' ? 'modern_2003' : frame === 'future' ? 'future' : frame === '2015' ? extended ? 'extended' : 'm15' : wholeCard;
  }
  function archiveMask(json, set) {
    _init_properties_Card_kt__xhy0y8();
    var tmp0 = json.r8('collector_number');
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.text.takeWhile' call
      var inductionVariable = 0;
      var last = tmp0.length;
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = charCodeAt(tmp0, index);
          if (!isDigit(it)) {
            tmp$ret$1 = substring(tmp0, 0, index);
            break $l$block;
          }
        }
         while (inductionVariable < last);
      tmp$ret$1 = tmp0;
    }
    var tmp0_elvis_lhs = toIntOrNull(tmp$ret$1);
    var number = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
    var japaneseFrame = set === 'sta' ? number >= 64 : json.r8('lang') === 'ja';
    if (!japaneseFrame)
      return 'archive_en';
    var tmp1_subject = json.r8('printed_name').length;
    var size = (0 <= tmp1_subject ? tmp1_subject <= 3 : false) ? 'xs' : tmp1_subject === 4 ? 's' : tmp1_subject === 5 || tmp1_subject === 6 ? 'm' : 'l';
    return 'archive_ja_' + size;
  }
  function varnish$has($treatments, foil) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface($treatments, Collection)) {
        tmp = $treatments.j();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = $treatments.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.s7_1.equals(foil)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function Foil_NONE_getInstance() {
    Foil_initEntries();
    return Foil_NONE_instance;
  }
  function Foil_TRADITIONAL_getInstance() {
    Foil_initEntries();
    return Foil_TRADITIONAL_instance;
  }
  function Foil_SURGE_getInstance() {
    Foil_initEntries();
    return Foil_SURGE_instance;
  }
  function Foil_GALAXY_getInstance() {
    Foil_initEntries();
    return Foil_GALAXY_instance;
  }
  function Foil_ETCHED_getInstance() {
    Foil_initEntries();
    return Foil_ETCHED_instance;
  }
  function Foil_METALLIC_INK_getInstance() {
    Foil_initEntries();
    return Foil_METALLIC_INK_instance;
  }
  function Foil_SILVER_getInstance() {
    Foil_initEntries();
    return Foil_SILVER_instance;
  }
  function Foil_OIL_SLICK_getInstance() {
    Foil_initEntries();
    return Foil_OIL_SLICK_instance;
  }
  function Foil_STEP_AND_COMPLEAT_getInstance() {
    Foil_initEntries();
    return Foil_STEP_AND_COMPLEAT_instance;
  }
  function Foil_HALO_getInstance() {
    Foil_initEntries();
    return Foil_HALO_instance;
  }
  function Foil_CONFETTI_getInstance() {
    Foil_initEntries();
    return Foil_CONFETTI_instance;
  }
  function Foil_RIPPLE_getInstance() {
    Foil_initEntries();
    return Foil_RIPPLE_instance;
  }
  function Foil_FRACTURE_getInstance() {
    Foil_initEntries();
    return Foil_FRACTURE_instance;
  }
  function Foil_DOUBLE_RAINBOW_getInstance() {
    Foil_initEntries();
    return Foil_DOUBLE_RAINBOW_instance;
  }
  function Foil_RAINBOW_getInstance() {
    Foil_initEntries();
    return Foil_RAINBOW_instance;
  }
  function Foil_TEXTURED_getInstance() {
    Foil_initEntries();
    return Foil_TEXTURED_instance;
  }
  function Foil_GILDED_getInstance() {
    Foil_initEntries();
    return Foil_GILDED_instance;
  }
  function Foil_NEON_INK_getInstance() {
    Foil_initEntries();
    return Foil_NEON_INK_instance;
  }
  function Foil_MANA_getInstance() {
    Foil_initEntries();
    return Foil_MANA_instance;
  }
  function Foil_FIRST_PLACE_getInstance() {
    Foil_initEntries();
    return Foil_FIRST_PLACE_instance;
  }
  function Foil_DRAGONSCALE_getInstance() {
    Foil_initEntries();
    return Foil_DRAGONSCALE_instance;
  }
  function Foil_RAISED_getInstance() {
    Foil_initEntries();
    return Foil_RAISED_instance;
  }
  function Foil_SPOTS_getInstance() {
    Foil_initEntries();
    return Foil_SPOTS_instance;
  }
  function Foil_METALLIC_LINES_getInstance() {
    Foil_initEntries();
    return Foil_METALLIC_LINES_instance;
  }
  function Foil_EMBOSSED_getInstance() {
    Foil_initEntries();
    return Foil_EMBOSSED_instance;
  }
  function Foil_INVISIBLE_INK_getInstance() {
    Foil_initEntries();
    return Foil_INVISIBLE_INK_instance;
  }
  function Foil_COSMIC_getInstance() {
    Foil_initEntries();
    return Foil_COSMIC_instance;
  }
  function Foil_SINGULARITY_getInstance() {
    Foil_initEntries();
    return Foil_SINGULARITY_instance;
  }
  function Foil_FACET_getInstance() {
    Foil_initEntries();
    return Foil_FACET_instance;
  }
  function Foil_GOLD_getInstance() {
    Foil_initEntries();
    return Foil_GOLD_instance;
  }
  function Foil_DAZZLE_getInstance() {
    Foil_initEntries();
    return Foil_DAZZLE_instance;
  }
  function Foil_VAULT_getInstance() {
    Foil_initEntries();
    return Foil_VAULT_instance;
  }
  function Foil_METAL_CARD_getInstance() {
    Foil_initEntries();
    return Foil_METAL_CARD_instance;
  }
  function Foil_AMPERSAND_getInstance() {
    Foil_initEntries();
    return Foil_AMPERSAND_instance;
  }
  var properties_initialized_Card_kt_c5k5da;
  function _init_properties_Card_kt__xhy0y8() {
    if (!properties_initialized_Card_kt_c5k5da) {
      properties_initialized_Card_kt_c5k5da = true;
      NO_STAR = setOf_0([Foil_NONE_getInstance(), Foil_ETCHED_getInstance()]);
      SHOWS_IN_SCANS = setOf_0([Foil_MANA_getInstance(), Foil_STEP_AND_COMPLEAT_getInstance(), Foil_GILDED_getInstance(), Foil_SURGE_getInstance(), Foil_CONFETTI_getInstance(), Foil_FRACTURE_getInstance(), Foil_RIPPLE_getInstance(), Foil_HALO_getInstance(), Foil_GALAXY_getInstance(), Foil_DOUBLE_RAINBOW_getInstance(), Foil_RAINBOW_getInstance(), Foil_TEXTURED_getInstance(), Foil_DRAGONSCALE_getInstance(), Foil_EMBOSSED_getInstance(), Foil_AMPERSAND_getInstance(), Foil_INVISIBLE_INK_getInstance()]);
      // Inline function 'kotlin.collections.map' call
      var this_0 = numberRangeToNumber(1213, 1217);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.h6_1;
      var last = this_0.i6_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$0 = 'sld_' + item;
          destination.d(tmp$ret$0);
        }
         while (!(item === last));
      PRINTED_MARKS = destination;
      WITH_WATERMARK = setOf_0(['m15', 'm15_extended', 'modern_2003']);
      FOIL_PATTERNS = mapOf([to('oilslick', new Treatment('Oil slick foil', Foil_OIL_SLICK_getInstance())), to('stepandcompleat', new Treatment('Step-and-compleat foil', Foil_STEP_AND_COMPLEAT_getInstance())), to('surgefoil', new Treatment('Surge foil', Foil_SURGE_getInstance())), to('galaxyfoil', new Treatment('Galaxy foil', Foil_GALAXY_getInstance())), to('silverscroll', new Treatment('Silver scroll foil', Foil_SILVER_getInstance())), to('silverfoil', new Treatment('Silver foil', Foil_SILVER_getInstance())), to('doublerainbow', new Treatment('Double rainbow foil', Foil_DOUBLE_RAINBOW_getInstance())), to('rainbowfoil', new Treatment('Rainbow foil', Foil_RAINBOW_getInstance())), to('halofoil', new Treatment('Halo foil', Foil_HALO_getInstance())), to('confettifoil', new Treatment('Confetti foil', Foil_CONFETTI_getInstance())), to('ripplefoil', new Treatment('Ripple foil', Foil_RIPPLE_getInstance())), to('fracturefoil', new Treatment('Fracture foil', Foil_FRACTURE_getInstance())), to('manafoil', new Treatment('Mana foil', Foil_MANA_getInstance())), to('firstplacefoil', new Treatment('First-place foil', Foil_FIRST_PLACE_getInstance())), to('dragonscalefoil', new Treatment('Dragonscale foil', Foil_DRAGONSCALE_getInstance())), to('textured', new Treatment('Textured foil', Foil_TEXTURED_getInstance())), to('gilded', new Treatment('Gilded foil', Foil_GILDED_getInstance())), to('raisedfoil', new Treatment('Raised foil', Foil_RAISED_getInstance())), to('neonink', new Treatment('Neon ink foil', Foil_NEON_INK_getInstance())), to('cosmicfoil', new Treatment('Cosmic foil', Foil_COSMIC_getInstance())), to('singularityfoil', new Treatment('Singularity foil', Foil_SINGULARITY_getInstance())), to('chocobotrackfoil', new Treatment('Chocobo track foil', Foil_TRADITIONAL_getInstance())), to('invisibleink', new Treatment('Invisible ink foil', Foil_INVISIBLE_INK_getInstance())), to('embossed', new Treatment('Embossed foil', Foil_EMBOSSED_getInstance())), to('facetfoil', new Treatment('Facet foil', Foil_FACET_getInstance())), to('gleaminggold', new Treatment('Gleaming gold foil', Foil_GOLD_getInstance())), to('dazzlefoil', new Treatment('Dazzle foil', Foil_DAZZLE_getInstance())), to('glossy', new Treatment('Glossy foil', Foil_GOLD_getInstance())), to('metal', new Treatment('Metal card', Foil_METAL_CARD_getInstance()))]);
      GOLD_ETCHED = setOf_0(['364', '366', '367']);
      FROM_THE_VAULT = Regex_init_$Create$('drb|v09|v1[0-7]');
      ORDINARY_LAYOUTS = setOf_0(['normal', 'transform', 'modal_dfc', 'adventure', 'meld', 'leveler', 'mutate', 'prototype', 'token', 'host', 'augment', 'prepare', 'reversible_card']);
      TOKEN_LAYOUTS = setOf_0(['token', 'emblem', 'double_faced_token']);
    }
  }
  function get_WITH_ARROW() {
    _init_properties_FaceMarks_kt__paszux();
    return WITH_ARROW;
  }
  var WITH_ARROW;
  function FaceMarks(iconOnRight, strip, arrow, planeswalker) {
    iconOnRight = iconOnRight === VOID ? false : iconOnRight;
    strip = strip === VOID ? false : strip;
    arrow = arrow === VOID ? false : arrow;
    planeswalker = planeswalker === VOID ? false : planeswalker;
    this.z8_1 = iconOnRight;
    this.a9_1 = strip;
    this.b9_1 = arrow;
    this.c9_1 = planeswalker;
  }
  protoOf(FaceMarks).toString = function () {
    return 'FaceMarks(iconOnRight=' + this.z8_1 + ', strip=' + this.a9_1 + ', arrow=' + this.b9_1 + ', planeswalker=' + this.c9_1 + ')';
  };
  protoOf(FaceMarks).hashCode = function () {
    var result = getBooleanHashCode(this.z8_1);
    result = imul(result, 31) + getBooleanHashCode(this.a9_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.b9_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.c9_1) | 0;
    return result;
  };
  protoOf(FaceMarks).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof FaceMarks))
      return false;
    if (!(this.z8_1 === other.z8_1))
      return false;
    if (!(this.a9_1 === other.a9_1))
      return false;
    if (!(this.b9_1 === other.b9_1))
      return false;
    if (!(this.c9_1 === other.c9_1))
      return false;
    return true;
  };
  function faceMarks(mask, print) {
    _init_properties_FaceMarks_kt__paszux();
    if (!(print.w7_1 === '2015') || mask === 'full_art' || mask === 'full_bleed' || mask === 'battle')
      return null;
    var planeswalker = startsWith(mask, 'planeswalker');
    switch (print.v7_1) {
      case 'modal_dfc':
        return new FaceMarks(VOID, true, VOID, planeswalker);
      case 'transform':
        return new FaceMarks(print.a8_1, VOID, !print.z7_1 && get_WITH_ARROW().p(mask), planeswalker);
      default:
        return null;
    }
  }
  function addFaceMarks(regions, width, height, marks) {
    _init_properties_FaceMarks_kt__paszux();
    if (marks.b9_1) {
      addArrow(regions, width, height, marks.c9_1 ? 651.0 : 647.0);
    }
    var scale = width / 672.0;
    var iconX = marks.z8_1 ? 672.0 - 66.0 : 66.0;
    var iconY = marks.c9_1 ? 59.0 : 72.0;
    var inductionVariable = 0;
    if (inductionVariable < height)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < width)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var px = (x + 0.5) / scale;
            var py = (y + 0.5) / scale;
            var tmp0 = px - iconX;
            // Inline function 'kotlin.math.hypot' call
            var y_0 = py - iconY;
            var icon = 28.0 - hypot(tmp0, y_0);
            // Inline function 'kotlin.math.abs' call
            var x_0 = py - (833.0 + 869.0) / 2;
            var tip = 300.0 - 0.55 * Math.abs(x_0) - px;
            var strip = marks.a9_1 ? minOf(px - 27.0, new Float32Array([py - 833.0, 869.0 - py, tip])) : -1.0;
            // Inline function 'kotlin.comparisons.maxOf' call
            var inside = Math.max(icon, strip);
            if (inside > 0) {
              regions[imul(y, width) + x | 0] = inside < 3.0 ? -16711936 : -16737946;
            }
          }
           while (inductionVariable_0 < width);
      }
       while (inductionVariable < height);
  }
  function addArrow(regions, width, height, tip) {
    _init_properties_FaceMarks_kt__paszux();
    var scale = width / 672.0;
    var inductionVariable = 0;
    if (inductionVariable < height)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = numberToInt(618.0 * scale);
        if (inductionVariable_0 < width)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp = tip - (x + 0.5) / scale;
            // Inline function 'kotlin.math.abs' call
            var x_0 = (y + 0.5) / scale - 803.0;
            var inside = tmp - 0.82 * Math.abs(x_0);
            if (inside > 0) {
              regions[imul(y, width) + x | 0] = inside < 10.0 ? -16711936 : -16776961;
            }
          }
           while (inductionVariable_0 < width);
      }
       while (inductionVariable < height);
  }
  var properties_initialized_FaceMarks_kt_er589;
  function _init_properties_FaceMarks_kt__paszux() {
    if (!properties_initialized_FaceMarks_kt_er589) {
      properties_initialized_FaceMarks_kt_er589 = true;
      WITH_ARROW = setOf_0(['m15', 'm15_extended', 'borderless', 'm15_extended_short', 'borderless_short', 'planeswalker_borderless', 'planeswalker_borderless_tall']);
    }
  }
  function get_TYPE_LINES() {
    _init_properties_Fit_kt__eo01jz();
    return TYPE_LINES;
  }
  var TYPE_LINES;
  function get_FAMILIES() {
    _init_properties_Fit_kt__eo01jz();
    return FAMILIES;
  }
  var FAMILIES;
  function TypeLine(top, bottom, from, to) {
    from = from === VOID ? 60 : from;
    to = to === VOID ? 612 : to;
    this.d9_1 = top;
    this.e9_1 = bottom;
    this.f9_1 = from;
    this.g9_1 = to;
  }
  function Family(masks, otherwise, least) {
    otherwise = otherwise === VOID ? null : otherwise;
    least = least === VOID ? 0.7 : least;
    this.h9_1 = masks;
    this.i9_1 = otherwise;
    this.j9_1 = least;
  }
  function edgeAt(image, width, height, line, from, to) {
    _init_properties_Fit_kt__eo01jz();
    var scale = width / 672.0;
    var start = numberToInt(from * scale);
    var end = numberToInt(to * scale);
    var best = 0.0;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = (line - 4 | 0) * scale;
    var inductionVariable = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = (line + 4 | 0) * scale;
    var tmp0 = roundToInt(this_1);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = height - 2 | 0;
    var last = Math.min(tmp0, b);
    if (inductionVariable <= last)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var sum = 0.0;
        var inductionVariable_0 = start;
        if (inductionVariable_0 < end)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var step = 255 * (light(image[imul(y + 1 | 0, width) + x | 0]) - light(image[imul(y - 1 | 0, width) + x | 0]));
            // Inline function 'kotlin.math.abs' call
            if (Math.abs(step) > 10) {
              var tmp = sum;
              // Inline function 'kotlin.math.sign' call
              sum = tmp + sign(step);
            }
          }
           while (inductionVariable_0 < end);
        var tmp0_0 = best;
        // Inline function 'kotlin.math.abs' call
        var x_0 = sum;
        // Inline function 'kotlin.comparisons.maxOf' call
        var b_0 = Math.abs(x_0) / (end - start | 0);
        best = Math.max(tmp0_0, b_0);
      }
       while (!(y === last));
    return best;
  }
  function fitMask(name, image, width, height) {
    _init_properties_Fit_kt__eo01jz();
    var tmp0_elvis_lhs = get_FAMILIES().u(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return name;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var family = tmp;
    // Inline function 'kotlin.collections.map' call
    var this_0 = family.h9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var line = getValue(get_TYPE_LINES(), item);
      var tmp$ret$0 = (edgeAt(image, width, height, line.d9_1, line.f9_1, line.g9_1) + edgeAt(image, width, height, line.e9_1, line.f9_1, line.g9_1)) / 2;
      destination.d(tmp$ret$0);
    }
    var fits = destination;
    var tmp0 = get_indices(fits);
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.collections.maxBy' call
      var iterator = tmp0.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$();
      var maxElem = iterator.h();
      if (!iterator.g()) {
        tmp$ret$3 = maxElem;
        break $l$block;
      }
      var it = maxElem;
      var maxValue = fits.i(it);
      do {
        var e = iterator.h();
        var v = fits.i(e);
        if (compareTo(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.g());
      tmp$ret$3 = maxElem;
    }
    var best = tmp$ret$3;
    return !(family.i9_1 == null) && fits.i(best) < family.j9_1 ? family.i9_1 : family.h9_1.i(best);
  }
  function TYPE_LINES$_anonymous_$all_u4acww($this_buildMap, line, masks) {
    // Inline function 'kotlin.collections.forEach' call
    var inductionVariable = 0;
    var last = masks.length;
    while (inductionVariable < last) {
      var element = masks[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      $this_buildMap.y1(element, line);
    }
    return Unit_instance;
  }
  var properties_initialized_Fit_kt_mk1ie7;
  function _init_properties_Fit_kt__eo01jz() {
    if (!properties_initialized_Fit_kt_mk1ie7) {
      properties_initialized_Fit_kt_mk1ie7 = true;
      // Inline function 'kotlin.collections.buildMap' call
      // Inline function 'kotlin.collections.buildMapInternal' call
      // Inline function 'kotlin.apply' call
      var this_0 = LinkedHashMap_init_$Create$();
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(527, 581), ['m15_extended', 'borderless', 'token_tall', 'token_tall_arched', 'token_tall_borderless']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(569, 620), ['m15_extended_short']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(654, 708), ['borderless_short']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(631, 685), ['token_short', 'token_short_arched', 'token_short_borderless']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(763, 817), ['token_textless', 'token_textless_arched', 'token_textless_borderless']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(524, 579), ['planeswalker', 'planeswalker_borderless']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(463, 517), ['planeswalker_tall', 'planeswalker_borderless_tall']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(789, 843), ['saga', 'saga_borderless']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(714, 768), ['saga_creature', 'saga_creature_borderless']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(770, 820, 60, 250), ['land_center', 'land_center_borderless']);
      TYPE_LINES$_anonymous_$all_u4acww(this_0, new TypeLine(791, 852, 110, 590), ['land_left', 'land_left_borderless']);
      TYPE_LINES = this_0.h2();
      FAMILIES = mapOf([to('extended', new Family(listOf_0(['m15_extended', 'm15_extended_short']))), to('borderless_text', new Family(listOf_0(['borderless', 'borderless_short', 'token_short_borderless']), 'full_bleed', 0.3)), to('token', new Family(listOf_0(['token_short', 'token_textless', 'token_tall']), 'full_art')), to('token_arched', new Family(listOf_0(['token_short_arched', 'token_textless_arched', 'token_tall_arched']), 'full_art')), to('token_borderless', new Family(listOf_0(['token_short_borderless', 'token_textless_borderless', 'token_tall_borderless']), 'full_bleed')), to('planeswalkers', new Family(listOf_0(['planeswalker', 'planeswalker_tall']))), to('planeswalkers_borderless', new Family(listOf_0(['planeswalker_borderless', 'planeswalker_borderless_tall']))), to('sagas', new Family(listOf_0(['saga', 'saga_creature']))), to('sagas_borderless', new Family(listOf_0(['saga_borderless', 'saga_creature_borderless']), 'full_bleed')), to('full_art_text', new Family(listOf_0(['token_tall', 'token_short', 'token_textless']), 'full_art')), to('full_art_land', new Family(listOf_0(['land_center', 'land_left', 'token_tall', 'token_short', 'token_textless']), 'full_art', 0.4)), to('full_bleed_text', new Family(listOf_0(['borderless', 'borderless_short', 'token_short_borderless', 'token_textless_borderless', 'planeswalker_borderless_tall']), 'full_bleed')), to('full_bleed_land', new Family(listOf_0(['land_left_borderless', 'land_center_borderless', 'borderless', 'borderless_short', 'token_short_borderless', 'token_textless_borderless']), 'full_bleed', 0.4))]);
    }
  }
  function get_BUSY() {
    _init_properties_FoilMap_kt__63r6le();
    return BUSY;
  }
  var BUSY;
  function get_BEAMS() {
    _init_properties_FoilMap_kt__63r6le();
    return BEAMS;
  }
  var BEAMS;
  function get_OLD_FRAMES() {
    _init_properties_FoilMap_kt__63r6le();
    return OLD_FRAMES;
  }
  var OLD_FRAMES;
  function get_PLAIN_INSIDE() {
    _init_properties_FoilMap_kt__63r6le();
    return PLAIN_INSIDE;
  }
  var PLAIN_INSIDE;
  function foilMap(image, regions, width, height, card, foil, scan, pattern, watermark) {
    scan = scan === VOID ? null : scan;
    pattern = pattern === VOID ? null : pattern;
    watermark = watermark === VOID ? null : watermark;
    _init_properties_FoilMap_kt__63r6le();
    var size = imul(width, height);
    var logo = foil.equals(Foil_EMBOSSED_getInstance()) || foil.equals(Foil_AMPERSAND_getInstance());
    var light_0 = new Float32Array(size);
    var intensity = new Float32Array(size);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var r = red(image[i]);
        var g = green(image[i]);
        var b = blue(image[i]);
        light_0[i] = light(image[i]);
        // Inline function 'kotlin.comparisons.maxOf' call
        var tmp$ret$0 = Math.max(g, b);
        var redness = coerceIn(r - tmp$ret$0, 0.0, 1.0);
        var vivid = vividness(image[i]) * (1 - 0.35 * redness);
        intensity[i] = 0.65 * light_0[i] + 0.35 * vivid;
      }
       while (inductionVariable < size);
    var smooth = blur(intensity, width, height, 1);
    var surroundings = blur(smooth, width, height, width / 14 | 0);
    var around = foil.equals(Foil_EMBOSSED_getInstance()) ? blur(light_0, width, height, width / 50 | 0) : null;
    var woodland = card.u6_1 === 'woodland';
    var strength = card.u6_1 === 'viking' || card.u6_1 === 'viking_planeswalker' ? 0.45 : card.k7_1 ? 0.7 : 1.0;
    var _destruct__k2r9zo = artRange(smooth, regions);
    var low = _destruct__k2r9zo.s5();
    var high = _destruct__k2r9zo.t5();
    var rim = contains(card.u6_1, 'borderless');
    var breakingNews = card.u6_1 === 'breaking_news';
    var beams = get_BEAMS().p(foil);
    var busy = get_BUSY().p(foil);
    var confetti = foil.equals(Foil_CONFETTI_getInstance());
    var vault = foil.equals(Foil_VAULT_getInstance());
    var fracture = foil.equals(Foil_FRACTURE_getInstance());
    var tmp;
    if (card.u6_1 === 'japan_showcase') {
      var tmp_0 = 0;
      var tmp_1 = new Float32Array(size);
      while (tmp_0 < size) {
        var tmp_2 = tmp_0;
        tmp_1[tmp_2] = 1 - step(0.1, 0.2, light_0[tmp_2]);
        tmp_0 = tmp_0 + 1 | 0;
      }
      tmp = blur(tmp_1, width, height, width / 130 | 0);
    } else {
      tmp = null;
    }
    var ink = tmp;
    var least = beams || vault ? 0.4 : fracture ? 0.3 : 0.1;
    var frameStrength = busy || beams || vault || foil.equals(Foil_TEXTURED_getInstance()) || foil.equals(Foil_DOUBLE_RAINBOW_getInstance()) ? 0.6 : woodland ? 0.5 : 0.34;
    var frameOnly = get_OLD_FRAMES().p(card.u6_1) && get_PLAIN_INSIDE().p(foil);
    var panelStrength = card.v6_1 || frameOnly ? 0.0 : confetti ? 0.6 : beams ? 0.45 : woodland || vault ? 0.3 : busy ? 0.25 : 0.16;
    var open = new Float32Array(size);
    var metal = new Float32Array(size);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < size)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var stamp = coerceIn((red(regions[i_0]) + green(regions[i_0]) + blue(regions[i_0]) - 1) / 2, 0.0, 1.0);
        var art = coerceAtLeast(red(regions[i_0]) - stamp, 0.0);
        var frame = coerceAtLeast(green(regions[i_0]) - stamp, 0.0);
        var panel = coerceAtLeast(blue(regions[i_0]) - stamp, 0.0);
        var border = coerceIn(1 - art - frame - panel - stamp, 0.0, 1.0);
        var relative = (smooth[i_0] - low) / (high - low);
        var artOpen = (least + (1 - least) * step(0.05, 1.0, 0.8 * relative + 1.3 * (smooth[i_0] - surroundings[i_0]))) * step(0.06, 0.14, light_0[i_0]);
        if (!(ink == null))
          artOpen = artOpen * (1 - step(0.2, 0.35, ink[i_0]) * step(0.4, 0.6, light_0[i_0]) * (1 - step(0.15, 0.3, vividness(image[i_0]))));
        if (frameOnly)
          artOpen = 0.0;
        var frameOpen = frameStrength * step(0.04, 0.3, light_0[i_0]);
        if (card.v6_1)
          frameOpen = frameOpen * (1 - step(0.86, 0.96, light_0[i_0]));
        var panelOpen = panelStrength * (beams || confetti ? step(0.06, 0.25, light_0[i_0]) : step(0.3, 0.85, light_0[i_0]));
        if (confetti)
          panelOpen = panelOpen * (1 - 0.6 * step(0.55, 0.75, light_0[i_0]));
        if (!(watermark == null) && !logo) {
          var tmp0 = panelOpen;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_0 = 0.85 * red(watermark[i_0]) * step(0.12, 0.4, light_0[i_0]);
          panelOpen = Math.max(tmp0, b_0);
        }
        var borderOpen = (fracture ? 0.95 : 0.5) * step(0.25, 0.7, light_0[i_0]);
        var stampOpen = stamp * 0.9 * step(0.1, 0.35, light_0[i_0]);
        var tmp_3;
        if (breakingNews) {
          tmp_3 = 0.45 * art * step(0.1, 0.26, vividness(image[i_0])) * step(0.1, 0.3, light_0[i_0]) + stampOpen;
        } else {
          tmp_3 = strength * (art * artOpen + frame * frameOpen + panel * panelOpen + border * borderOpen) + stampOpen;
        }
        var usual = tmp_3;
        var tmp0_safe_receiver = logo ? watermark : pattern;
        var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver[i_0];
        var marked = red(tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs);
        switch (foil.x_1) {
          case 0:
            break;
          case 3:
            var letter = step(0.55, 0.75, light_0[i_0]);
            var boxOpen = 0.8 * step(0.05, 0.22, light_0[i_0]) * (1 - 0.7 * letter);
            var paleBox = panelStrength * 2 * step(0.3, 0.85, light_0[i_0]);
            open[i_0] = art * artOpen + panel * (rim ? boxOpen : paleBox) + (rim ? 0.0 : frame * frameOpen) + stampOpen;
            break;
          case 4:
            open[i_0] = art * artOpen * (card.l7_1 ? 0.0 : 0.45) + frame * frameOpen + panel * panelOpen * 0.25;
            break;
          case 5:
            metal[i_0] = marked;
            break;
          case 23:
            metal[i_0] = marked * step(0.06, 0.13, light_0[i_0]) * (1 - step(0.55, 0.72, light_0[i_0]));
            break;
          case 6:
            open[i_0] = (0.15 + 0.85 * step(0.25, 0.8, light_0[i_0])) * step(0.05, 0.14, light_0[i_0]);
            break;
          case 7:
            var letter_0 = panel * step(0.45, 0.65, light_0[i_0]);
            open[i_0] = step(0.07, 0.3, light_0[i_0]) * (1 - 0.2 * panel) * (1 - 0.6 * letter_0);
            break;
          case 16:
            metal[i_0] = frame;
            open[i_0] = stampOpen;
            break;
          case 21:
            metal[i_0] = (1 - art) * goldness(image[i_0]);
            open[i_0] = usual;
            break;
          case 24:
            var ink_0 = panel * step(0.35, 0.55, ensureNotNull(around)[i_0]) * (1 - step(0.15, 0.45, light_0[i_0]));
            // Inline function 'kotlin.comparisons.maxOf' call

            var b_1 = 0.85 * marked * (1 - border) * (1 - step(0.55, 0.75, light_0[i_0]) * panel * 0.3) * (1 - ink_0);
            open[i_0] = Math.max(stampOpen, b_1);
            break;
          case 33:
            open[i_0] = usual * (1 - 0.12 * marked);
            break;
          case 15:
            // Inline function 'kotlin.comparisons.maxOf' call

            var b_2 = 0.65 + 0.25 * art * artOpen - 0.3 * (panel + border);
            open[i_0] = Math.max(usual, b_2) * (1 - 0.6 * panel * step(0.55, 0.75, light_0[i_0]));
            break;
          case 29:
            metal[i_0] = goldness(image[i_0]);
            break;
          case 30:
          case 32:
            open[i_0] = 1.0;
            break;
          case 17:
            metal[i_0] = step(0.35, 0.65, vividness(image[i_0]));
            open[i_0] = usual;
            break;
          default:
            open[i_0] = usual;
            break;
        }
        if (logo || (!(pattern == null) && !foil.equals(Foil_METALLIC_LINES_getInstance()))) {
          metal[i_0] = marked;
        }
      }
       while (inductionVariable_0 < size);
    closeManaSymbols(open, width, card);
    if (!get_NO_STAR().p(foil)) {
      var tmp3_safe_receiver = card.b7_1;
      if (tmp3_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        openFoilStar(open, image, width, height, tmp3_safe_receiver);
      }
    }
    if (!foil.equals(Foil_NONE_getInstance())) {
      var tmp4_safe_receiver = card.a7_1;
      if (tmp4_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        openSerialPlate(open, metal, image, width, height, tmp4_safe_receiver);
      }
    }
    if (scan == null)
      null;
    else {
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = scan.length;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_4 = scan;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp_4, open, 0, 0, endIndex);
    }
    if (foil.equals(Foil_TEXTURED_getInstance())) {
      var tmp6_safe_receiver = card.h7_1;
      var everywhere = (tmp6_safe_receiver == null ? null : startsWith(tmp6_safe_receiver, 'ribs/otp')) === true;
      var _destruct__k2r9zo_0 = ribs(light_0, regions, pattern, everywhere, width, height);
      var alongX = _destruct__k2r9zo_0.s5();
      var alongY = _destruct__k2r9zo_0.t5();
      var matte = everywhere ? booleanArray(size) : textBoxes(regions, width, height);
      var tmp_5 = 0;
      var tmp_6 = new Int32Array(size);
      while (tmp_5 < size) {
        var tmp_7 = tmp_5;
        var g_0 = matte[tmp_7] ? 0.5 : alongX[tmp_7];
        var b_3 = matte[tmp_7] ? 0.5 : alongY[tmp_7];
        tmp_6[tmp_7] = -16777216 | byte(open[tmp_7]) << 16 | byte(g_0) << 8 | byte(b_3);
        tmp_5 = tmp_5 + 1 | 0;
      }
      return tmp_6;
    }
    var height3d;
    switch (foil.x_1) {
      case 16:
      case 21:
        height3d = metal;
        break;
      case 32:
        height3d = light_0;
        break;
      default:
        height3d = open;
        break;
    }
    var relief = blur(height3d, width, height, 2);
    var tmp_8 = 0;
    var tmp_9 = new Int32Array(size);
    while (tmp_8 < size) {
      var tmp_10 = tmp_8;
      tmp_9[tmp_10] = -16777216 | byte(open[tmp_10]) << 16 | byte(metal[tmp_10]) << 8 | byte(relief[tmp_10]);
      tmp_8 = tmp_8 + 1 | 0;
    }
    return tmp_9;
  }
  function ribs(light, regions, traced, onFrame, width, height) {
    _init_properties_FoilMap_kt__63r6le();
    var soft = blur(light, width, height, 2);
    var x = new Float32Array(light.length);
    var y = new Float32Array(light.length);
    var inductionVariable = 1;
    var last = height - 1 | 0;
    if (inductionVariable < last)
      do {
        var row = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 1;
        var last_0 = width - 1 | 0;
        if (inductionVariable_0 < last_0)
          do {
            var column = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var i = imul(row, width) + column | 0;
            var right = soft[i + 1 | 0] - soft[i - 1 | 0];
            var down = soft[i + width | 0] - soft[i - width | 0];
            var art = red(regions[i]);
            x[i] = art * (down * down - right * right);
            y[i] = -2 * art * right * down;
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
    var near = width / 24 | 0;
    var wideX = blur(blur(x, width, height, near), width, height, imul(near, 4));
    var wideY = blur(blur(y, width, height, near), width, height, imul(near, 4));
    var nearX = blur(blur(x, width, height, near), width, height, near);
    var nearY = blur(blur(y, width, height, near), width, height, near);
    var inductionVariable_1 = 0;
    var last_1 = light.length - 1 | 0;
    if (inductionVariable_1 <= last_1)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var a = nearX[i_0] + 0.3 * wideX[i_0] + 1.0E-6;
        var b = nearY[i_0] + 0.3 * wideY[i_0];
        if (!(traced == null)) {
          var tmp0 = a;
          // Inline function 'kotlin.math.hypot' call
          var y_0 = b;
          var guess = 0.15 / hypot(tmp0, y_0);
          a = a * guess + 2 * red(traced[i_0]) - 1;
          b = b * guess + 2 * green(traced[i_0]) - 1;
        }
        var depth = 0.3 + 0.7 * (traced == null ? 0.6 : blue(traced[i_0])) * (onFrame ? 1.0 : red(regions[i_0]));
        var tmp = 0.5 * depth;
        var tmp0_0 = a;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = b;
        var tmp$ret$1 = hypot(tmp0_0, y_1);
        var scale = tmp / coerceAtLeast(tmp$ret$1, 1.0E-9);
        x[i_0] = 0.5 + a * scale;
        y[i_0] = 0.5 + b * scale;
      }
       while (inductionVariable_1 <= last_1);
    return to(x, y);
  }
  function textBoxes(regions, width, height) {
    _init_properties_FoilMap_kt__63r6le();
    var result = booleanArray(regions.length);
    var inductionVariable = 0;
    if (inductionVariable < width)
      do {
        var column = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var top = 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= height)
          $l$loop: do {
            var row = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (row < height && blue(regions[imul(row, width) + column | 0]) - red(regions[imul(row, width) + column | 0]) > 0.5)
              continue $l$loop;
            if ((row - top | 0) > (height / 12 | 0)) {
              var inductionVariable_1 = top;
              if (inductionVariable_1 < row)
                do {
                  var inside = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  result[imul(inside, width) + column | 0] = true;
                }
                 while (inductionVariable_1 < row);
            }
            top = row + 1 | 0;
          }
           while (!(row === height));
      }
       while (inductionVariable < width);
    var inductionVariable_2 = 0;
    var last = regions.length - 1 | 0;
    if (inductionVariable_2 <= last)
      do {
        var i = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        if ((i % width | 0) > 0 && result[i - 1 | 0] && blue(regions[i]) - red(regions[i]) > 0.5) {
          result[i] = true;
        }
      }
       while (inductionVariable_2 <= last);
    return result;
  }
  function byte(v) {
    _init_properties_FoilMap_kt__63r6le();
    return numberToInt(coerceIn(v, 0.0, 1.0) * 255 + 0.5);
  }
  function step(from, to, v) {
    _init_properties_FoilMap_kt__63r6le();
    var t = coerceIn((v - from) / (to - from), 0.0, 1.0);
    return t * t * (3 - 2 * t);
  }
  function goldness(p) {
    _init_properties_FoilMap_kt__63r6le();
    var r = red(p);
    var g = green(p);
    var b = blue(p);
    if (r < g || g < b)
      return 0.0;
    return step(0.3, 0.45, (r - b) / (r + 0.001)) * step(0.3, 0.5, r) * step(0.35, 0.55, (g - b) / (r - b + 0.001));
  }
  function vividness(p) {
    _init_properties_FoilMap_kt__63r6le();
    var tmp = brightest(p);
    var tmp0 = red(p);
    var tmp2 = green(p);
    // Inline function 'kotlin.comparisons.minOf' call
    var c = blue(p);
    return tmp - Math.min(tmp0, tmp2, c);
  }
  function artRange(values, regions) {
    _init_properties_FoilMap_kt__63r6le();
    var counts = new Int32Array(256);
    var total = {_v: 0};
    var inductionVariable = 0;
    var last = values.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (red(regions[i]) > 0.5) {
          var _index_0__fvwizt = byte(values[i]);
          counts[_index_0__fvwizt] = counts[_index_0__fvwizt] + 1 | 0;
          total._v = total._v + 1 | 0;
        }
      }
       while (inductionVariable <= last);
    if (total._v === 0)
      return to(0.0, 1.0);
    var low = artRange$percentile(counts, total, 0.1);
    var tmp0 = artRange$percentile(counts, total, 0.95);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = low + 0.15;
    var tmp$ret$0 = Math.max(tmp0, b);
    return to(low, tmp$ret$0);
  }
  function blur(source, width, height, radius) {
    _init_properties_FoilMap_kt__63r6le();
    var middle = new Float32Array(source.length);
    var result = new Float32Array(source.length);
    line(source, middle, height, width, 1, width, radius);
    line(middle, result, width, height, width, 1, radius);
    return result;
  }
  function line(from, to, lines, length, next, nextLine, radius) {
    _init_properties_FoilMap_kt__63r6le();
    var inductionVariable = 0;
    if (inductionVariable < lines)
      do {
        var l = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var start = imul(l, nextLine);
        var sum = 0.0;
        var inductionVariable_0 = -radius | 0;
        if (inductionVariable_0 <= radius)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            sum = sum + from[start + imul(coerceIn_0(k, 0, length - 1 | 0), next) | 0];
          }
           while (!(k === radius));
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < length)
          do {
            var k_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            to[start + imul(k_0, next) | 0] = sum / (imul(2, radius) + 1 | 0);
            var tmp = sum;
            var tmp0 = (k_0 + radius | 0) + 1 | 0;
            // Inline function 'kotlin.comparisons.minOf' call
            var b = length - 1 | 0;
            var tmp$ret$0 = Math.min(tmp0, b);
            var tmp_0 = from[start + imul(tmp$ret$0, next) | 0];
            // Inline function 'kotlin.comparisons.maxOf' call
            var a = k_0 - radius | 0;
            var tmp$ret$1 = Math.max(a, 0);
            sum = tmp + (tmp_0 - from[start + imul(tmp$ret$1, next) | 0]);
          }
           while (inductionVariable_1 < length);
      }
       while (inductionVariable < lines);
  }
  function artRange$percentile(counts, total, share) {
    var seen = 0;
    var inductionVariable = 0;
    if (inductionVariable <= 255)
      do {
        var v = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        seen = seen + counts[v] | 0;
        if (seen >= total._v * share)
          return v / 255.0;
      }
       while (inductionVariable <= 255);
    return 1.0;
  }
  var properties_initialized_FoilMap_kt_a7htog;
  function _init_properties_FoilMap_kt__63r6le() {
    if (!properties_initialized_FoilMap_kt_a7htog) {
      properties_initialized_FoilMap_kt_a7htog = true;
      BUSY = setOf_0([Foil_SURGE_getInstance(), Foil_CONFETTI_getInstance(), Foil_FRACTURE_getInstance()]);
      BEAMS = setOf_0([Foil_DRAGONSCALE_getInstance(), Foil_MANA_getInstance(), Foil_RIPPLE_getInstance(), Foil_HALO_getInstance()]);
      OLD_FRAMES = setOf_0(['classic_1993', 'classic_1997', 'split_1997']);
      PLAIN_INSIDE = setOf_0([Foil_TRADITIONAL_getInstance(), Foil_DOUBLE_RAINBOW_getInstance(), Foil_ETCHED_getInstance()]);
    }
  }
  var FoilStar_LARGE_instance;
  var FoilStar_MEDIUM_instance;
  var FoilStar_SMALL_instance;
  function Point(x, y) {
    this.k9_1 = x;
    this.l9_1 = y;
  }
  function share($this, dx, dy) {
    var inside = -1.0;
    var _iterator__ex2g4s = $this.r9_1.f();
    while (_iterator__ex2g4s.g()) {
      var ray = _iterator__ex2g4s.h();
      var tmp0 = ray.k9_1;
      // Inline function 'kotlin.math.hypot' call
      var y = ray.l9_1;
      var length = hypot(tmp0, y);
      var along = (dx * ray.k9_1 + dy * ray.l9_1) / length;
      if (along >= 0) {
        var tmp0_0 = inside;
        var tmp = $this.q9_1 * (1 - along / length);
        // Inline function 'kotlin.math.abs' call
        var x = dx * ray.l9_1 - dy * ray.k9_1;
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = tmp - Math.abs(x) / length;
        inside = Math.max(tmp0_0, b);
      }
    }
    if (dx > 0 && dx < $this.u9_1.k9_1) {
      var bend = ($this.u9_1.l9_1 / $this.u9_1.k9_1 - $this.t9_1.l9_1 / $this.t9_1.k9_1) / ($this.u9_1.k9_1 - $this.t9_1.k9_1);
      var edge = dx * ($this.t9_1.l9_1 / $this.t9_1.k9_1 + bend * (dx - $this.t9_1.k9_1));
      var tmp0_1 = inside;
      var tmp0_2 = dy - edge;
      var tmp2 = edge + $this.s9_1 * (1 - dx / $this.u9_1.k9_1) - dy;
      // Inline function 'kotlin.comparisons.minOf' call
      var c = -dy;
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_0 = Math.min(tmp0_2, tmp2, c);
      inside = Math.max(tmp0_1, b_0);
    }
    return coerceIn(inside + 0.5, 0.0, 1.0);
  }
  function access$_get_rays__r7wv8i($this) {
    return $this.r9_1;
  }
  function access$_get_end__v7fsbu($this) {
    return $this.u9_1;
  }
  function access$share($this, dx, dy) {
    return share($this, dx, dy);
  }
  var FoilStar_entriesInitialized;
  function FoilStar_initEntries() {
    if (FoilStar_entriesInitialized)
      return Unit_instance;
    FoilStar_entriesInitialized = true;
    FoilStar_LARGE_instance = new FoilStar('LARGE', 0, 136.0, 829.5, 3.4, listOf_0([new Point(0.0, -62.0), new Point(39.0, -39.0), new Point(80.0, 0.0), new Point(36.0, 36.0), new Point(0.0, 57.0), new Point(-36.0, 36.0), new Point(-70.0, 0.0), new Point(-45.0, -44.0)]), 17.0, new Point(127.0, -32.0), new Point(204.0, -11.0));
    FoilStar_MEDIUM_instance = new FoilStar('MEDIUM', 1, 129.5, 830.0, 2.7, listOf_0([new Point(0.0, -47.0), new Point(25.0, -25.0), new Point(56.0, 0.0), new Point(26.0, 27.0), new Point(0.0, 52.0), new Point(-25.0, 26.0), new Point(-57.0, 0.0), new Point(-25.0, -25.0)]), 15.5, new Point(137.0, -35.0), new Point(214.0, -21.5));
    FoilStar_SMALL_instance = new FoilStar('SMALL', 2, 150.5, 833.5, 2.5, listOf_0([new Point(0.0, -43.0), new Point(22.0, -22.0), new Point(47.0, 0.0), new Point(25.0, 25.0), new Point(0.0, 48.0), new Point(-23.0, 24.0), new Point(-47.0, 0.0), new Point(-21.0, -21.0)]), 14.0, new Point(129.0, -32.5), new Point(190.0, -21.5));
  }
  function FoilStar(name, ordinal, x, y, half, rays, tail, top, end) {
    Enum.call(this, name, ordinal);
    this.o9_1 = x;
    this.p9_1 = y;
    this.q9_1 = half;
    this.r9_1 = rays;
    this.s9_1 = tail;
    this.t9_1 = top;
    this.u9_1 = end;
  }
  function foilStar(set, number, released, mask, finishes) {
    return !(mask === 'classic_1997') || !finishes.p('foil') ? null : compareTo(released, '2000-02-01') < 0 || setOf_0(['7ed', 'tsb', 'rvr']).p(set) || startsWith(number, 'TSB-') ? FoilStar_LARGE_getInstance() : compareTo(released, '2015-01-01') < 0 ? FoilStar_MEDIUM_getInstance() : FoilStar_SMALL_getInstance();
  }
  function paintFoilStar(image, width, height, star) {
    var boxEnd = numberToInt((star.p9_1 - 3) * width / 672.0);
    // Inline function 'dev.foilcards.FoilStar.eachPixel' call
    var scale = width / 672.0;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = access$_get_rays__r7wv8i(star).f();
    if (!iterator.g())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator.h().l9_1;
    while (iterator.g()) {
      var v = iterator.h().l9_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    var tmp$ret$3 = minValue;
    var tmp = numberToInt((star.p9_1 + tmp$ret$3) * scale) - 1 | 0;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = access$_get_rays__r7wv8i(star).f();
    if (!iterator_0.g())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator_0.h().l9_1;
    while (iterator_0.g()) {
      var v_0 = iterator_0.h().l9_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_0 = maxValue;
      maxValue = Math.max(a_0, v_0);
    }
    var tmp$ret$7 = maxValue;
    var tmp0 = numberToInt((star.p9_1 + tmp$ret$7) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = height - 1 | 0;
    var tmp$ret$8 = Math.min(tmp0, b);
    var rows = numberRangeToNumber(tmp, tmp$ret$8);
    // Inline function 'kotlin.collections.minOf' call
    var iterator_1 = access$_get_rays__r7wv8i(star).f();
    if (!iterator_1.g())
      throw NoSuchElementException_init_$Create$();
    var minValue_0 = iterator_1.h().k9_1;
    while (iterator_1.g()) {
      var v_1 = iterator_1.h().k9_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a_1 = minValue_0;
      minValue_0 = Math.min(a_1, v_1);
    }
    var tmp$ret$12 = minValue_0;
    var tmp_0 = numberToInt((star.o9_1 + tmp$ret$12) * scale) - 1 | 0;
    var tmp0_0 = numberToInt((star.o9_1 + access$_get_end__v7fsbu(star).k9_1) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = width - 1 | 0;
    var tmp$ret$13 = Math.min(tmp0_0, b_0);
    var columns = numberRangeToNumber(tmp_0, tmp$ret$13);
    var inductionVariable = rows.h6_1;
    var last = rows.i6_1;
    if (inductionVariable <= last)
      do {
        var row = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = columns.h6_1;
        var last_0 = columns.i6_1;
        if (inductionVariable_0 <= last_0)
          do {
            var column = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var covered = access$share(star, (column + 0.5) / scale - star.o9_1, (row + 0.5) / scale - star.p9_1);
            if (covered > 0) {
              var i = imul(row, width) + column | 0;
              var ink = (i / width | 0) < boxEnd ? 1 - step(0.12, 0.35, light(image[i])) : 0.0;
              image[i] = mixed(image[i], -5197642, covered * (1 - ink));
            }
          }
           while (!(column === last_0));
      }
       while (!(row === last));
  }
  function openFoilStar(open, image, width, height, star) {
    // Inline function 'dev.foilcards.FoilStar.eachPixel' call
    var scale = width / 672.0;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = access$_get_rays__r7wv8i(star).f();
    if (!iterator.g())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator.h().l9_1;
    while (iterator.g()) {
      var v = iterator.h().l9_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    var tmp$ret$3 = minValue;
    var tmp = numberToInt((star.p9_1 + tmp$ret$3) * scale) - 1 | 0;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = access$_get_rays__r7wv8i(star).f();
    if (!iterator_0.g())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator_0.h().l9_1;
    while (iterator_0.g()) {
      var v_0 = iterator_0.h().l9_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_0 = maxValue;
      maxValue = Math.max(a_0, v_0);
    }
    var tmp$ret$7 = maxValue;
    var tmp0 = numberToInt((star.p9_1 + tmp$ret$7) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = height - 1 | 0;
    var tmp$ret$8 = Math.min(tmp0, b);
    var rows = numberRangeToNumber(tmp, tmp$ret$8);
    // Inline function 'kotlin.collections.minOf' call
    var iterator_1 = access$_get_rays__r7wv8i(star).f();
    if (!iterator_1.g())
      throw NoSuchElementException_init_$Create$();
    var minValue_0 = iterator_1.h().k9_1;
    while (iterator_1.g()) {
      var v_1 = iterator_1.h().k9_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a_1 = minValue_0;
      minValue_0 = Math.min(a_1, v_1);
    }
    var tmp$ret$12 = minValue_0;
    var tmp_0 = numberToInt((star.o9_1 + tmp$ret$12) * scale) - 1 | 0;
    var tmp0_0 = numberToInt((star.o9_1 + access$_get_end__v7fsbu(star).k9_1) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = width - 1 | 0;
    var tmp$ret$13 = Math.min(tmp0_0, b_0);
    var columns = numberRangeToNumber(tmp_0, tmp$ret$13);
    var inductionVariable = rows.h6_1;
    var last = rows.i6_1;
    if (inductionVariable <= last)
      do {
        var row = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = columns.h6_1;
        var last_0 = columns.i6_1;
        if (inductionVariable_0 <= last_0)
          do {
            var column = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var covered = access$share(star, (column + 0.5) / scale - star.o9_1, (row + 0.5) / scale - star.p9_1);
            if (covered > 0) {
              var i = imul(row, width) + column | 0;
              var tmp0_1 = open[i];
              // Inline function 'kotlin.comparisons.maxOf' call
              var b_1 = 0.9 * covered * step(0.12, 0.35, light(image[i]));
              open[i] = Math.max(tmp0_1, b_1);
            }
          }
           while (!(column === last_0));
      }
       while (!(row === last));
    return Unit_instance;
  }
  function FoilStar_LARGE_getInstance() {
    FoilStar_initEntries();
    return FoilStar_LARGE_instance;
  }
  function FoilStar_MEDIUM_getInstance() {
    FoilStar_initEntries();
    return FoilStar_MEDIUM_instance;
  }
  function FoilStar_SMALL_getInstance() {
    FoilStar_initEntries();
    return FoilStar_SMALL_instance;
  }
  function gildedRegions(layers, width, height, card) {
    var scale = width / 672.0;
    var tmp = 0;
    var tmp_0 = layers.length;
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var x = ((tmp_2 % width | 0) + 0.5) / scale;
      var y = ((tmp_2 / width | 0) + 0.5) / scale;
      var tmp0_safe_receiver = card.x6_1;
      var tmp_3;
      if (tmp0_safe_receiver == null) {
        tmp_3 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_3 = (x > (tmp0_safe_receiver.v9_1 - 4 | 0) && x < (tmp0_safe_receiver.x9_1 + 2 | 0) && y > (tmp0_safe_receiver.w9_1 - 4 | 0) && y < (tmp0_safe_receiver.y9_1 + 2 | 0));
      }
      var tmp1_elvis_lhs = tmp_3;
      var plate = tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
      var shift = plate ? 0 : card.e7_1 ? 8 : 16;
      tmp_1[tmp_2] = -16777216 | (layers[tmp_2] >> shift & 255) << 8;
      tmp = tmp + 1 | 0;
    }
    var regions = tmp_1;
    var tmp0_elvis_lhs = card.y6_1;
    var tmp_4;
    if (tmp0_elvis_lhs == null) {
      return regions;
    } else {
      tmp_4 = tmp0_elvis_lhs;
    }
    var stamp = tmp_4;
    var inductionVariable = 0;
    var last = regions.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y_0 = ((i / width | 0) + 0.5) / scale;
        var tmp0 = ((i % width | 0) + 0.5) / scale - 336.0;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = y_0 - 893.3;
        var away = hypot(tmp0, y_1);
        if (away < 45.8 && y_0 < 869.0) {
          regions[i] = away > 39.3 ? -16711936 : -16777216;
        }
      }
       while (inductionVariable <= last);
    addStamp(regions, width, height, stamp, false);
    return regions;
  }
  function get_WIZARDS() {
    _init_properties_Logos_kt__6a3v7a();
    return WIZARDS;
  }
  var WIZARDS;
  function get_LOGOS() {
    _init_properties_Logos_kt__6a3v7a();
    return LOGOS;
  }
  var LOGOS;
  function Logo(url, left, top, scaleX, scaleY, ring) {
    ring = ring === VOID ? null : ring;
    this.aa_1 = url;
    this.ba_1 = left;
    this.ca_1 = top;
    this.da_1 = scaleX;
    this.ea_1 = scaleY;
    this.fa_1 = ring;
  }
  function Ring(x, y, inner, outer) {
    this.ga_1 = x;
    this.ha_1 = y;
    this.ia_1 = inner;
    this.ja_1 = outer;
  }
  function logoOf(card) {
    _init_properties_Logos_kt__6a3v7a();
    var tmp0 = get_LOGOS();
    // Inline function 'kotlin.collections.get' call
    var key = card.g7_1;
    var tmp0_elvis_lhs = (isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).u(key);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp0_0 = get_LOGOS();
      // Inline function 'kotlin.collections.get' call
      var key_0 = card.h7_1;
      tmp = (isInterface(tmp0_0, KtMap) ? tmp0_0 : THROW_CCE()).u(key_0);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var properties_initialized_Logos_kt_fp33o8;
  function _init_properties_Logos_kt__6a3v7a() {
    if (!properties_initialized_Logos_kt_fp33o8) {
      properties_initialized_Logos_kt_fp33o8 = true;
      WIZARDS = new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-wotc.svg', 112.6, 483.2, 14.182, 14.241);
      LOGOS = mapOf([to('arena_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-arena.svg', 158.0, 538.1, 10.937, 10.996)), to('dci_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-dci.svg', 75.0, 462.2, 16.281, 15.428)), to('embossed_pafr', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-dnd.svg', -122.6, -25.0, 30.114, 30.001)), to('embossed_rex', new Logo('https://cdn.jsdelivr.net/npm/keyrune@3.20.0/svg/rex.svg', 54.6, 95.5, 20.354, 20.308, new Ring(338.0, 414.0, 276.0, 291.0))), to('fnm_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-fnm.svg', 164.0, 543.7, 10.687, 10.644)), to('grandprix_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-grandprix2.svg', 105.0, 479.3, 14.531, 14.572)), to('junior_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-junior.svg', 116.0, 495.3, 13.5, 13.574)), to('junioreurope_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-junioreurope.svg', 114.9, 494.3, 13.72, 13.627)), to('mtg_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-mtg.svg', 78.0, 447.5, 15.969, 16.565)), to('protour_2003', new Logo('https://cdn.jsdelivr.net/npm/mana-font@1.18.0/svg/watermark-protour.svg', 136.0, 481.2, 14.314, 14.454)), to('wotc_2003', get_WIZARDS()), to('wotc_2015', get_WIZARDS())]);
    }
  }
  function get_PLACES() {
    _init_properties_ManaSymbols_kt__jnwb32();
    return PLACES;
  }
  var PLACES;
  function placesOf(card) {
    _init_properties_ManaSymbols_kt__jnwb32();
    var tmp;
    if (card.u6_1 === 'japan_showcase') {
      // Inline function 'kotlin.collections.List' call
      // Inline function 'kotlin.collections.MutableList' call
      var size = card.c7_1;
      var list = ArrayList_init_$Create$_0(size);
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < size)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$0 = to(606 - imul(36, index) | 0, 70);
          list.d(tmp$ret$0);
        }
         while (inductionVariable < size);
      tmp = list;
    } else {
      // Inline function 'kotlin.collections.orEmpty' call
      var tmp0_elvis_lhs = get_PLACES().u(card.u6_1);
      var tmp$ret$5 = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
      tmp = take(tmp$ret$5, card.c7_1);
    }
    return tmp;
  }
  function closeManaSymbols(open, width, card) {
    _init_properties_ManaSymbols_kt__jnwb32();
    var scale = width / 672.0;
    var radius = card.u6_1 === 'japan_showcase' ? 17.5 : 26.0;
    var _iterator__ex2g4s = placesOf(card).f();
    while (_iterator__ex2g4s.g()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.h();
      var x = _destruct__k2r9zo.s5();
      var y = _destruct__k2r9zo.t5();
      var inductionVariable = numberToInt((y - radius - 1) * scale);
      var last = numberToInt((y + radius + 1) * scale);
      if (inductionVariable <= last)
        do {
          var row = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = numberToInt((x - radius - 1) * scale);
          var last_0 = numberToInt((x + radius + 1) * scale);
          if (inductionVariable_0 <= last_0)
            do {
              var column = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var tmp0 = (column + 0.5) / scale - x;
              // Inline function 'kotlin.math.hypot' call
              var y_0 = (row + 0.5) / scale - y;
              var outside = hypot(tmp0, y_0) - radius;
              var _index_0__fvwizt = imul(row, width) + column | 0;
              open[_index_0__fvwizt] = open[_index_0__fvwizt] * coerceIn(outside + 0.5, 0.0, 1.0);
            }
             while (!(column === last_0));
        }
         while (!(row === last));
    }
  }
  var properties_initialized_ManaSymbols_kt_phzs3g;
  function _init_properties_ManaSymbols_kt__jnwb32() {
    if (!properties_initialized_ManaSymbols_kt_phzs3g) {
      properties_initialized_ManaSymbols_kt_phzs3g = true;
      PLACES = mapOf([to('future', listOf_0([to(107, 154), to(81, 211), to(74, 279), to(72, 347), to(84, 417), to(125, 486)])), to('future_textless', listOf_0([to(107, 154), to(80, 221), to(80, 300)]))]);
    }
  }
  function red(p) {
    return (p >> 16 & 255) / 255.0;
  }
  function green(p) {
    return (p >> 8 & 255) / 255.0;
  }
  function blue(p) {
    return (p & 255) / 255.0;
  }
  function light(p) {
    return 0.299 * red(p) + 0.587 * green(p) + 0.114 * blue(p);
  }
  function brightest(p) {
    var tmp0 = red(p);
    var tmp2 = green(p);
    // Inline function 'kotlin.comparisons.maxOf' call
    var c = blue(p);
    return Math.max(tmp0, tmp2, c);
  }
  function outsideBox(x, y, left, top, width, height, radius) {
    // Inline function 'kotlin.math.abs' call
    var x_0 = x - left - width / 2.0;
    var dx = Math.abs(x_0) - width / 2.0 + radius;
    // Inline function 'kotlin.math.abs' call
    var x_1 = y - top - height / 2.0;
    var dy = Math.abs(x_1) - height / 2.0 + radius;
    // Inline function 'kotlin.comparisons.maxOf' call
    var tmp0 = Math.max(dx, 0.0);
    // Inline function 'kotlin.comparisons.maxOf' call
    // Inline function 'kotlin.math.hypot' call
    var y_0 = Math.max(dy, 0.0);
    var tmp = hypot(tmp0, y_0);
    // Inline function 'kotlin.comparisons.maxOf' call
    // Inline function 'kotlin.comparisons.minOf' call
    var a = Math.max(dx, dy);
    return tmp + Math.min(a, 0.0) - radius;
  }
  function get_USUAL() {
    _init_properties_PowerBox_kt__vcqusa();
    return USUAL;
  }
  var USUAL;
  function get_BY_MASK() {
    _init_properties_PowerBox_kt__vcqusa();
    return BY_MASK;
  }
  var BY_MASK;
  function PowerBox(left, top, right, bottom, radius) {
    radius = radius === VOID ? 14 : radius;
    this.v9_1 = left;
    this.w9_1 = top;
    this.x9_1 = right;
    this.y9_1 = bottom;
    this.z9_1 = radius;
  }
  protoOf(PowerBox).toString = function () {
    return 'PowerBox(left=' + this.v9_1 + ', top=' + this.w9_1 + ', right=' + this.x9_1 + ', bottom=' + this.y9_1 + ', radius=' + this.z9_1 + ')';
  };
  protoOf(PowerBox).hashCode = function () {
    var result = this.v9_1;
    result = imul(result, 31) + this.w9_1 | 0;
    result = imul(result, 31) + this.x9_1 | 0;
    result = imul(result, 31) + this.y9_1 | 0;
    result = imul(result, 31) + this.z9_1 | 0;
    return result;
  };
  protoOf(PowerBox).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PowerBox))
      return false;
    if (!(this.v9_1 === other.v9_1))
      return false;
    if (!(this.w9_1 === other.w9_1))
      return false;
    if (!(this.x9_1 === other.x9_1))
      return false;
    if (!(this.y9_1 === other.y9_1))
      return false;
    if (!(this.z9_1 === other.z9_1))
      return false;
    return true;
  };
  function powerBox(mask, frame) {
    _init_properties_PowerBox_kt__vcqusa();
    var tmp;
    switch (mask) {
      case 'classic_1993':
      case 'classic_1997':
      case 'ghostfire':
      case 'multiverse_invocation':
        tmp = null;
        break;
      default:
        // Inline function 'kotlin.collections.contains' call

        // Inline function 'kotlin.collections.containsKey' call

        var this_0 = get_BY_MASK();
        if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).t(mask)) {
          tmp = get_BY_MASK().u(mask);
        } else {
          if (frame === '2015') {
            tmp = get_USUAL();
          } else {
            tmp = null;
          }
        }

        break;
    }
    return tmp;
  }
  function addPowerBox(regions, width, height, box) {
    _init_properties_PowerBox_kt__vcqusa();
    var scale = width / 672.0;
    var tmp = numberToInt(box.w9_1 * scale);
    var tmp0 = numberToInt(box.y9_1 * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = height - 1 | 0;
    var tmp$ret$0 = Math.min(tmp0, b);
    var rows = numberRangeToNumber(tmp, tmp$ret$0);
    var tmp_0 = numberToInt(box.v9_1 * scale);
    var tmp0_0 = numberToInt(box.x9_1 * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = width - 1 | 0;
    var tmp$ret$1 = Math.min(tmp0_0, b_0);
    var columns = numberRangeToNumber(tmp_0, tmp$ret$1);
    var inductionVariable = rows.h6_1;
    var last = rows.i6_1;
    if (inductionVariable <= last)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = columns.h6_1;
        var last_0 = columns.i6_1;
        if (inductionVariable_0 <= last_0)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var edge = outsideBox((x + 0.5) / scale, (y + 0.5) / scale, box.v9_1, box.w9_1, box.x9_1 - box.v9_1 | 0, box.y9_1 - box.w9_1 | 0, box.z9_1);
            var cover = coerceIn(0.5 - edge, 0.0, 1.0);
            var middle = coerceIn(-7.0 - edge + 0.5, 0.0, 1.0);
            var i = imul(y, width) + x | 0;
            var old = regions[i];
            regions[i] = -16777216 | addPowerBox$blend(old, cover, 16, 0.0) | addPowerBox$blend(old, cover, 8, 1 - 0.4 * middle) | addPowerBox$blend(old, cover, 0, 0.4 * middle);
          }
           while (!(x === last_0));
      }
       while (!(y === last));
  }
  function addPowerBox$blend(old, cover, shift, new_0) {
    var before = old >> shift & 255;
    return numberToInt(before + (new_0 * 255 - before) * cover + 0.5) << shift;
  }
  var properties_initialized_PowerBox_kt_4u9qwo;
  function _init_properties_PowerBox_kt__vcqusa() {
    if (!properties_initialized_PowerBox_kt_4u9qwo) {
      properties_initialized_PowerBox_kt_4u9qwo = true;
      USUAL = new PowerBox(523, 832, 634, 887);
      BY_MASK = mapOf([to('modern_2003', new PowerBox(498, 829, 605, 888)), to('future', new PowerBox(510, 832, 621, 898)), to('future_textless', new PowerBox(510, 832, 621, 898)), to('textless_arched', new PowerBox(497, 832, 620, 892, 10)), to('assassin', new PowerBox(530, 823, 638, 886, 4)), to('dossier', new PowerBox(522, 824, 643, 885, 6)), to('magnified', new PowerBox(522, 824, 643, 885, 6)), to('fang', new PowerBox(516, 826, 644, 890)), to('hedron', new PowerBox(516, 826, 644, 890)), to('ninja', new PowerBox(520, 828, 644, 888)), to('scroll', new PowerBox(522, 826, 636, 886, 4)), to('stained_glass', new PowerBox(526, 832, 640, 890, 10)), to('pip_boy', new PowerBox(530, 830, 626, 882, 6))]);
    }
  }
  function SerialPlate(left, top, width, height, gold) {
    gold = gold === VOID ? false : gold;
    this.ka_1 = left;
    this.la_1 = top;
    this.ma_1 = width;
    this.na_1 = height;
    this.oa_1 = gold;
  }
  protoOf(SerialPlate).toString = function () {
    return 'SerialPlate(left=' + this.ka_1 + ', top=' + this.la_1 + ', width=' + this.ma_1 + ', height=' + this.na_1 + ', gold=' + this.oa_1 + ')';
  };
  protoOf(SerialPlate).hashCode = function () {
    var result = this.ka_1;
    result = imul(result, 31) + this.la_1 | 0;
    result = imul(result, 31) + this.ma_1 | 0;
    result = imul(result, 31) + this.na_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.oa_1) | 0;
    return result;
  };
  protoOf(SerialPlate).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialPlate))
      return false;
    if (!(this.ka_1 === other.ka_1))
      return false;
    if (!(this.la_1 === other.la_1))
      return false;
    if (!(this.ma_1 === other.ma_1))
      return false;
    if (!(this.na_1 === other.na_1))
      return false;
    if (!(this.oa_1 === other.oa_1))
      return false;
    return true;
  };
  function paintSerialPlate(image, scan, width, height, plate) {
    var shine = plate.oa_1 ? -870622 : -3552818;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    // Inline function 'dev.foilcards.eachPixel' call
    var scale = width / 672.0;
    var tmp = numberToInt(plate.la_1 * scale) - 1 | 0;
    var tmp0 = numberToInt((plate.la_1 + plate.na_1 | 0) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = height - 1 | 0;
    var tmp$ret$0 = Math.min(tmp0, b);
    var rows = numberRangeToNumber(tmp, tmp$ret$0);
    var tmp_0 = numberToInt(plate.ka_1 * scale) - 1 | 0;
    var tmp0_0 = numberToInt((plate.ka_1 + plate.ma_1 | 0) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = width - 1 | 0;
    var tmp$ret$1 = Math.min(tmp0_0, b_0);
    var columns = numberRangeToNumber(tmp_0, tmp$ret$1);
    var inductionVariable = rows.h6_1;
    var last = rows.i6_1;
    if (inductionVariable <= last)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = columns.h6_1;
        var last_0 = columns.i6_1;
        if (inductionVariable_0 <= last_0)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp0_1 = imul(y, width) + x | 0;
            if (outsideBox((x + 0.5) / scale, (y + 0.5) / scale, plate.ka_1, plate.la_1, plate.ma_1, plate.na_1, 9.0) < -2 * 3.5) {
              this_0.d(brightest(scan[tmp0_1]));
            }
          }
           while (!(x === last_0));
      }
       while (!(y === last));
    var inside = this_0.h2();
    var black = sorted(inside).i(inside.k() / 2 | 0);
    var nearby = new Float32Array(width);
    // Inline function 'dev.foilcards.eachPixel' call
    var scale_0 = width / 672.0;
    var tmp_1 = numberToInt(plate.la_1 * scale_0) - 1 | 0;
    var tmp0_2 = numberToInt((plate.la_1 + plate.na_1 | 0) * scale_0) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_1 = height - 1 | 0;
    var tmp$ret$8 = Math.min(tmp0_2, b_1);
    var rows_0 = numberRangeToNumber(tmp_1, tmp$ret$8);
    var tmp_2 = numberToInt(plate.ka_1 * scale_0) - 1 | 0;
    var tmp0_3 = numberToInt((plate.ka_1 + plate.ma_1 | 0) * scale_0) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_2 = width - 1 | 0;
    var tmp$ret$9 = Math.min(tmp0_3, b_2);
    var columns_0 = numberRangeToNumber(tmp_2, tmp$ret$9);
    var inductionVariable_1 = rows_0.h6_1;
    var last_1 = rows_0.i6_1;
    if (inductionVariable_1 <= last_1)
      do {
        var y_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = columns_0.h6_1;
        var last_2 = columns_0.i6_1;
        if (inductionVariable_2 <= last_2)
          do {
            var x_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var tmp0_4 = imul(y_0, width) + x_0 | 0;
            if (outsideBox((x_0 + 0.5) / scale_0, (y_0 + 0.5) / scale_0, plate.ka_1, plate.la_1, plate.ma_1, plate.na_1, 9.0) < -2 * 3.5) {
              var inductionVariable_3 = (tmp0_4 % width | 0) - 8 | 0;
              var last_3 = (tmp0_4 % width | 0) + 8 | 0;
              if (inductionVariable_3 <= last_3)
                do {
                  var x_1 = inductionVariable_3;
                  inductionVariable_3 = inductionVariable_3 + 1 | 0;
                  if (0 <= x_1 ? x_1 < width : false) {
                    var tmp0_5 = nearby[x_1];
                    // Inline function 'kotlin.comparisons.maxOf' call
                    var b_3 = brightest(scan[tmp0_4]);
                    nearby[x_1] = Math.max(tmp0_5, b_3);
                  }
                }
                 while (!(x_1 === last_3));
            }
          }
           while (!(x_0 === last_2));
      }
       while (!(y_0 === last_1));
    // Inline function 'dev.foilcards.eachPixel' call
    var scale_1 = width / 672.0;
    var tmp_3 = numberToInt(plate.la_1 * scale_1) - 1 | 0;
    var tmp0_6 = numberToInt((plate.la_1 + plate.na_1 | 0) * scale_1) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_4 = height - 1 | 0;
    var tmp$ret$13 = Math.min(tmp0_6, b_4);
    var rows_1 = numberRangeToNumber(tmp_3, tmp$ret$13);
    var tmp_4 = numberToInt(plate.ka_1 * scale_1) - 1 | 0;
    var tmp0_7 = numberToInt((plate.ka_1 + plate.ma_1 | 0) * scale_1) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_5 = width - 1 | 0;
    var tmp$ret$14 = Math.min(tmp0_7, b_5);
    var columns_1 = numberRangeToNumber(tmp_4, tmp$ret$14);
    var inductionVariable_4 = rows_1.h6_1;
    var last_4 = rows_1.i6_1;
    if (inductionVariable_4 <= last_4)
      do {
        var y_1 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        var inductionVariable_5 = columns_1.h6_1;
        var last_5 = columns_1.i6_1;
        if (inductionVariable_5 <= last_5)
          do {
            var x_2 = inductionVariable_5;
            inductionVariable_5 = inductionVariable_5 + 1 | 0;
            var tmp0_8 = imul(y_1, width) + x_2 | 0;
            var outside = outsideBox((x_2 + 0.5) / scale_1, (y_1 + 0.5) / scale_1, plate.ka_1, plate.la_1, plate.ma_1, plate.na_1, 9.0);
            // Inline function 'kotlin.comparisons.maxOf' call
            var a = nearby[tmp0_8 % width | 0] - black;
            var range = Math.max(a, 0.12);
            var tmp0_9 = step(black + 0.25 * range, black + 0.75 * range, brightest(scan[tmp0_8]));
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_6 = coerceIn(outside + 3.5 + 0.5, 0.0, 1.0);
            var bare = Math.max(tmp0_9, b_6);
            image[tmp0_8] = mixed(image[tmp0_8], mixed(-15264230, shine, bare), coerceIn(0.5 - outside, 0.0, 1.0));
          }
           while (!(x_2 === last_5));
      }
       while (!(y_1 === last_4));
  }
  function openSerialPlate(open, metal, image, width, height, plate) {
    // Inline function 'dev.foilcards.eachPixel' call
    var scale = width / 672.0;
    var tmp = numberToInt(plate.la_1 * scale) - 1 | 0;
    var tmp0 = numberToInt((plate.la_1 + plate.na_1 | 0) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = height - 1 | 0;
    var tmp$ret$0 = Math.min(tmp0, b);
    var rows = numberRangeToNumber(tmp, tmp$ret$0);
    var tmp_0 = numberToInt(plate.ka_1 * scale) - 1 | 0;
    var tmp0_0 = numberToInt((plate.ka_1 + plate.ma_1 | 0) * scale) + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = width - 1 | 0;
    var tmp$ret$1 = Math.min(tmp0_0, b_0);
    var columns = numberRangeToNumber(tmp_0, tmp$ret$1);
    var inductionVariable = rows.h6_1;
    var last = rows.i6_1;
    if (inductionVariable <= last)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = columns.h6_1;
        var last_0 = columns.i6_1;
        if (inductionVariable_0 <= last_0)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp0_1 = imul(y, width) + x | 0;
            if (outsideBox((x + 0.5) / scale, (y + 0.5) / scale, plate.ka_1, plate.la_1, plate.ma_1, plate.na_1, 9.0) < 0) {
              open[tmp0_1] = step(0.2, 0.6, light(image[tmp0_1]));
              metal[tmp0_1] = 0.0;
            }
          }
           while (!(x === last_0));
      }
       while (!(y === last));
    return Unit_instance;
  }
  function mixed(from, to, share) {
    return -16777216 | mixed$part(from, to, share, 16) | mixed$part(from, to, share, 8) | mixed$part(from, to, share, 0);
  }
  function mixed$part($from, $to, $share, shift) {
    var before = $from >> shift & 255;
    return numberToInt(before + (($to >> shift & 255) - before | 0) * $share + 0.5) << shift;
  }
  function paintBorderSilver(image, width, height, card) {
    var scale = width / 672.0;
    var side = numberToInt((card.u6_1 === 'japan_showcase' ? 27 : 34) * scale);
    var bottom = coerceAtMost(numberToInt(858 * scale), height);
    var seen = booleanArray(image.length);
    var queue = new Int32Array(image.length);
    var end = {_v: 0};
    var corner = numberToInt(10 * scale);
    var inductionVariable = 0;
    if (inductionVariable < width)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        paintBorderSilver$visit(width, bottom, seen, image, queue, end, side, corner, x, 0);
      }
       while (inductionVariable < width);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < bottom)
      do {
        var y = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        paintBorderSilver$visit(width, bottom, seen, image, queue, end, side, corner, 0, y);
        paintBorderSilver$visit(width, bottom, seen, image, queue, end, side, corner, width - 1 | 0, y);
      }
       while (inductionVariable_0 < bottom);
    var next = 0;
    while (next < end._v) {
      var _unary__edvuaz = next;
      next = _unary__edvuaz + 1 | 0;
      var i = queue[_unary__edvuaz];
      var x_0 = i % width | 0;
      var y_0 = i / width | 0;
      paintBorderSilver$visit(width, bottom, seen, image, queue, end, side, corner, x_0 - 1 | 0, y_0);
      paintBorderSilver$visit(width, bottom, seen, image, queue, end, side, corner, x_0 + 1 | 0, y_0);
      paintBorderSilver$visit(width, bottom, seen, image, queue, end, side, corner, x_0, y_0 - 1 | 0);
      paintBorderSilver$visit(width, bottom, seen, image, queue, end, side, corner, x_0, y_0 + 1 | 0);
    }
    var inductionVariable_1 = 0;
    var last = end._v;
    if (inductionVariable_1 < last)
      do {
        var k = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var i_0 = queue[k];
        var silver = 0.824 * (1 - step(0.2 * 0.45, 0.45, brightest(image[i_0])));
        image[i_0] = -16777216 | paintBorderSilver$part(image, i_0, silver, 16) | paintBorderSilver$part(image, i_0, silver, 8) | paintBorderSilver$part(image, i_0, silver, 0);
      }
       while (inductionVariable_1 < last);
  }
  function paintBorderSilver$inside($width, side, corner, x, y) {
    // Inline function 'kotlin.comparisons.minOf' call
    var b = ($width - 1 | 0) - x | 0;
    var dx = Math.min(x, b) - side | 0;
    var dy = y - side | 0;
    var tmp;
    if (dx >= 0 && dy >= 0) {
      var tmp_0;
      if (dx >= corner || dy >= corner) {
        tmp_0 = true;
      } else {
        var tmp0 = corner - dx | 0;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = corner - dy | 0;
        tmp_0 = hypot(tmp0, y_0) <= corner;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function paintBorderSilver$visit($width, bottom, seen, $image, queue, end, side, corner, x, y) {
    if (!(0 <= x ? x < $width : false) || !(0 <= y ? y < bottom : false) || paintBorderSilver$inside($width, side, corner, x, y))
      return Unit_instance;
    var i = imul(y, $width) + x | 0;
    if (seen[i] || brightest($image[i]) > 0.45)
      return Unit_instance;
    seen[i] = true;
    var _unary__edvuaz = end._v;
    end._v = _unary__edvuaz + 1 | 0;
    queue[_unary__edvuaz] = i;
  }
  function paintBorderSilver$part($image, i, silver, shift) {
    // Inline function 'kotlin.comparisons.minOf' call
    var a = ($image[i] >> shift & 255) + numberToInt(255 * silver) | 0;
    return Math.min(a, 255) << shift;
  }
  var Stamp_OVAL_instance;
  var Stamp_TRIANGLE_instance;
  var Stamp_ACORN_instance;
  var Stamp_HEART_instance;
  var Stamp_ROUND_instance;
  var Stamp_entriesInitialized;
  function Stamp_initEntries() {
    if (Stamp_entriesInitialized)
      return Unit_instance;
    Stamp_entriesInitialized = true;
    Stamp_OVAL_instance = new Stamp('OVAL', 0, 306, 855, 366, 886);
    Stamp_TRIANGLE_instance = new Stamp('TRIANGLE', 1, 306, 855, 366, 889);
    Stamp_ACORN_instance = new Stamp('ACORN', 2, 324, 860, 351, 889);
    Stamp_HEART_instance = new Stamp('HEART', 3, 311, 866, 360, 912);
    Stamp_ROUND_instance = new Stamp('ROUND', 4, 320, 834, 354, 868);
  }
  function Stamp(name, ordinal, left, top, right, bottom) {
    Enum.call(this, name, ordinal);
    this.ra_1 = left;
    this.sa_1 = top;
    this.ta_1 = right;
    this.ua_1 = bottom;
  }
  protoOf(Stamp).va = function (x, y) {
    var halfWidth = (this.ta_1 - this.ra_1 | 0) / 2.0;
    var halfHeight = (this.ua_1 - this.sa_1 | 0) / 2.0;
    var dx = x - this.ra_1 - halfWidth;
    var dy = y - this.sa_1 - halfHeight;
    if (this.equals(Stamp_TRIANGLE_getInstance())) {
      // Inline function 'kotlin.math.hypot' call
      var y_0 = 2 * halfHeight;
      var slant = hypot(halfWidth, y_0);
      // Inline function 'kotlin.math.abs' call
      var side = (Math.abs(dx) * 2 * halfHeight + (dy - halfHeight) * halfWidth) / slant;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = -halfHeight - dy;
      return Math.max(a, side);
    }
    var tmp0 = dx / halfWidth;
    // Inline function 'kotlin.math.hypot' call
    var y_1 = dy / halfHeight;
    var tmp = hypot(tmp0, y_1) - 1;
    // Inline function 'kotlin.comparisons.minOf' call
    return tmp * Math.min(halfWidth, halfHeight);
  };
  function stamp(name, frame) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(name) === 0) {
      tmp = null;
    } else {
      switch (frame) {
        case '1997':
        case '1993':
          switch (name) {
            case 'circle':
            case 'oval':
              tmp = Stamp_ROUND_getInstance();
              break;
            default:
              tmp = null;
              break;
          }

          break;
        default:
          if (!(frame === '2015')) {
            tmp = null;
          } else {
            if (name === 'triangle') {
              tmp = Stamp_TRIANGLE_getInstance();
            } else {
              if (name === 'acorn') {
                tmp = Stamp_ACORN_getInstance();
              } else {
                if (name === 'heart') {
                  tmp = Stamp_HEART_getInstance();
                } else {
                  tmp = Stamp_OVAL_getInstance();
                }
              }
            }
          }

          break;
      }
    }
    return tmp;
  }
  function addStamp(regions, width, height, stamp, bend) {
    bend = bend === VOID ? true : bend;
    var scale = width / 672.0;
    var tmp = numberToInt((stamp.sa_1 - 13 | 0) * scale);
    var tmp0 = numberToInt((stamp.ua_1 + 2 | 0) * scale);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = height - 1 | 0;
    var tmp$ret$0 = Math.min(tmp0, b);
    var rows = numberRangeToNumber(tmp, tmp$ret$0);
    var tmp_0 = numberToInt((stamp.ra_1 - 13 | 0) * scale);
    var tmp0_0 = numberToInt((stamp.ta_1 + 13 | 0) * scale);
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = width - 1 | 0;
    var tmp$ret$1 = Math.min(tmp0_0, b_0);
    var columns = numberRangeToNumber(tmp_0, tmp$ret$1);
    var inductionVariable = rows.h6_1;
    var last = rows.i6_1;
    if (inductionVariable <= last)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = columns.h6_1;
        var last_0 = columns.i6_1;
        if (inductionVariable_0 <= last_0)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var outside = stamp.va((x + 0.5) / scale, (y + 0.5) / scale);
            var i = imul(y, width) + x | 0;
            if (outside < 0) {
              regions[i] = -1;
            } else if (bend && outside < 13 && y / scale < 868 && (regions[i] & 16711680) === 0) {
              regions[i] = -16711936;
            }
          }
           while (!(x === last_0));
      }
       while (!(y === last));
  }
  function Stamp_OVAL_getInstance() {
    Stamp_initEntries();
    return Stamp_OVAL_instance;
  }
  function Stamp_TRIANGLE_getInstance() {
    Stamp_initEntries();
    return Stamp_TRIANGLE_instance;
  }
  function Stamp_ACORN_getInstance() {
    Stamp_initEntries();
    return Stamp_ACORN_instance;
  }
  function Stamp_HEART_getInstance() {
    Stamp_initEntries();
    return Stamp_HEART_instance;
  }
  function Stamp_ROUND_getInstance() {
    Stamp_initEntries();
    return Stamp_ROUND_instance;
  }
  function get_manaScale() {
    return manaScale;
  }
  var manaScale;
  function get_cardWidth() {
    return cardWidth;
  }
  var cardWidth;
  function get_pictureWidth() {
    return pictureWidth;
  }
  var pictureWidth;
  function get_pictureHeight() {
    return pictureHeight;
  }
  var pictureHeight;
  function get_watermarkLeft() {
    return watermarkLeft;
  }
  var watermarkLeft;
  function get_watermarkTop() {
    return watermarkTop;
  }
  var watermarkTop;
  function get_manaPattern() {
    return manaPattern;
  }
  var manaPattern;
  function get_manaSymbols() {
    return manaSymbols;
  }
  var manaSymbols;
  function Way(label, foil) {
    this.label = label;
    this.foil = foil;
  }
  protoOf(Way).wa = function () {
    return this.label;
  };
  protoOf(Way).xa = function () {
    return this.foil;
  };
  function CardLogo(logo) {
    this.url = logo.aa_1;
    this.left = logo.ba_1;
    this.top = logo.ca_1;
    this.scaleX = logo.da_1;
    this.scaleY = logo.ea_1;
    var tmp = this;
    var tmp0_safe_receiver = logo.fa_1;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp_0 = [tmp0_safe_receiver.ga_1, tmp0_safe_receiver.ha_1, tmp0_safe_receiver.ia_1, tmp0_safe_receiver.ja_1];
    }
    tmp.ring = tmp_0;
  }
  protoOf(CardLogo).ya = function () {
    return this.url;
  };
  protoOf(CardLogo).za = function () {
    return this.left;
  };
  protoOf(CardLogo).ab = function () {
    return this.top;
  };
  protoOf(CardLogo).bb = function () {
    return this.scaleX;
  };
  protoOf(CardLogo).cb = function () {
    return this.scaleY;
  };
  protoOf(CardLogo).db = function () {
    return this.ring;
  };
  function FoilCard(card) {
    this.eb_1 = card;
    this.name = this.eb_1.q6_1;
    this.imageUrl = this.eb_1.s6_1;
    this.mask = this.eb_1.u6_1;
    this.treatments = ways(this.eb_1.w6_1);
    var tmp = this;
    var tmp0_safe_receiver = this.eb_1.d7_1;
    tmp.twinSet = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.f8_1;
    var tmp_0 = this;
    var tmp0_safe_receiver_0 = this.eb_1.g7_1;
    var tmp_1;
    if (tmp0_safe_receiver_0 == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = 'watermarks/' + tmp0_safe_receiver_0 + '.webp';
    }
    tmp_0.watermarkFile = tmp_1;
    var tmp_2 = this;
    var tmp0_safe_receiver_1 = logoOf(this.eb_1);
    var tmp_3;
    if (tmp0_safe_receiver_1 == null) {
      tmp_3 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_3 = new CardLogo(tmp0_safe_receiver_1);
    }
    tmp_2.logo = tmp_3;
    this.hasSerialPlate = !(this.eb_1.a7_1 == null);
  }
  protoOf(FoilCard).fb = function () {
    return this.name;
  };
  protoOf(FoilCard).gb = function () {
    return this.imageUrl;
  };
  protoOf(FoilCard).hb = function () {
    return this.mask;
  };
  protoOf(FoilCard).ib = function () {
    return this.treatments;
  };
  protoOf(FoilCard).jb = function () {
    return this.twinSet;
  };
  protoOf(FoilCard).kb = function () {
    return this.watermarkFile;
  };
  protoOf(FoilCard).lb = function () {
    return this.logo;
  };
  protoOf(FoilCard).plainPicture = function (found) {
    var tmp0_safe_receiver = this.eb_1.d7_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(found.length);
      var inductionVariable = 0;
      var last = found.length;
      while (inductionVariable < last) {
        var item = found[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$0 = new JsJson(item);
        destination.d(tmp$ret$0);
      }
      tmp = plainPicture(destination, tmp0_safe_receiver);
    }
    return tmp;
  };
  protoOf(FoilCard).maskFile = function (foil) {
    return maskFile(this.eb_1, foilOf(foil));
  };
  protoOf(FoilCard).patternFile = function (foil) {
    return patternFile(this.eb_1, foilOf(foil));
  };
  protoOf(FoilCard).fitted = function (image, width, height) {
    return new FoilCard(this.eb_1.d8(numbers(image), width, height));
  };
  protoOf(FoilCard).withOwnBorder = function (image, width, height) {
    var tmp;
    var tmp0_safe_receiver = this.eb_1.d7_1;
    if (!((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.h8_1) === true)) {
      tmp = image;
    } else {
      // Inline function 'kotlin.also' call
      var this_0 = numbers(image);
      paintBorderSilver(this_0, width, height, this.eb_1);
      tmp = bytes(this_0);
    }
    return tmp;
  };
  protoOf(FoilCard).withFoilStar = function (image, width, height, foil, clean) {
    var tmp0_elvis_lhs = this.eb_1.c8(foilOf(foil), clean);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return image;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var star = tmp;
    // Inline function 'kotlin.also' call
    var this_0 = numbers(image);
    paintFoilStar(this_0, width, height, star);
    return bytes(this_0);
  };
  protoOf(FoilCard).mb = function () {
    return this.hasSerialPlate;
  };
  protoOf(FoilCard).withSerialPlate = function (image, scan, width, height) {
    // Inline function 'kotlin.also' call
    var this_0 = numbers(image);
    paintSerialPlate(this_0, numbers(scan), width, height, ensureNotNull(this.eb_1.a7_1));
    return bytes(this_0);
  };
  protoOf(FoilCard).foilMap = function (image, width, height, foil, mask, pattern, watermark) {
    var pixels = numbers(image);
    var regions = regionsOf(this.eb_1, foilOf(foil), numbers(mask), width, height);
    var tmp = foilOf(foil);
    var tmp_0;
    if (pattern == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = numbers(pattern);
    }
    var tmp_1 = tmp_0;
    var tmp_2;
    if (watermark == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_2 = numbers(watermark);
    }
    return bytes(foilMap(pixels, regions, width, height, this.eb_1, tmp, VOID, tmp_1, tmp_2));
  };
  function parseCard_0(json, frames, back) {
    var tmp0_safe_receiver = parseCard(new JsJson(json), new SpecialFrames(new JsJson(frames)), back);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = new FoilCard(tmp0_safe_receiver);
    }
    return tmp;
  }
  function treatmentsOf(json) {
    return ways(treatments(new JsJson(json), ''));
  }
  function isFoilPattern(name) {
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_0 = get_FOIL_PATTERNS();
    return (isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).t(name);
  }
  function at($this, name) {
    return $this.nb_1[name];
  }
  function JsJson(value) {
    this.nb_1 = value;
  }
  protoOf(JsJson).x8 = function (name) {
    return at(this, name) != null;
  };
  protoOf(JsJson).r8 = function (name) {
    var tmp;
    if (this.x8(name)) {
      var tmp_0 = toString_1(at(this, name));
      tmp = typeof tmp_0 === 'string' ? tmp_0 : THROW_CCE();
    } else {
      tmp = '';
    }
    return tmp;
  };
  protoOf(JsJson).y8 = function (name) {
    return at(this, name) == true;
  };
  protoOf(JsJson).v8 = function (name) {
    return this.x8(name) ? new JsJson(at(this, name)) : null;
  };
  protoOf(JsJson).q8 = function (name) {
    var tmp = at(this, name);
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs = (!(tmp == null) ? isArray(tmp) : false) ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.emptyArray' call
      tmp_0 = [];
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = tmp_0;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.length);
    var inductionVariable = 0;
    var last = this_0.length;
    while (inductionVariable < last) {
      var item = this_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$2 = new JsJson(item);
      destination.d(tmp$ret$2);
    }
    return destination;
  };
  protoOf(JsJson).s8 = function (name) {
    var tmp = at(this, name);
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs = (!(tmp == null) ? isArray(tmp) : false) ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.emptyArray' call
      tmp_0 = [];
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = tmp_0;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.length);
    var inductionVariable = 0;
    var last = this_0.length;
    while (inductionVariable < last) {
      var item = this_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp_1 = toString_1(item);
      var tmp$ret$2 = typeof tmp_1 === 'string' ? tmp_1 : THROW_CCE();
      destination.d(tmp$ret$2);
    }
    return destination;
  };
  function numbers(bytes) {
    var pixels = new Int32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4 | 0);
    var tmp = 0;
    var tmp_0 = pixels.length;
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      // Inline function 'org.khronos.webgl.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = pixels[tmp_2];
      tmp_1[tmp_2] = swapped(tmp$ret$1);
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  }
  function bytes(numbers) {
    var pixels = new Int32Array(numbers.length);
    // Inline function 'kotlin.js.asDynamic' call
    var fast = pixels;
    var inductionVariable = 0;
    var last = numbers.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        fast[i] = swapped(numbers[i]);
      }
       while (inductionVariable <= last);
    return new Uint8ClampedArray(pixels.buffer);
  }
  function swapped(p) {
    return p & -16711936 | p >> 16 & 255 | (p & 255) << 16;
  }
  function ways(treatments) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(treatments, 10));
    var _iterator__ex2g4s = treatments.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$0 = new Way(item.r7_1, item.s7_1.q7_1);
      destination.d(tmp$ret$0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(destination);
  }
  function foilOf(id) {
    var tmp0 = get_entries();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.first' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.q7_1 === id) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
    }
    return tmp$ret$1;
  }
  //region block: post-declaration
  protoOf(InternalHashMap).w2 = containsAllEntries;
  //endregion
  //region block: init
  Companion_instance = new Companion();
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_2 = new Companion_2();
  Companion_instance_4 = new Companion_4();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  EmptyIterator_instance = new EmptyIterator();
  NaturalOrderComparator_instance = new NaturalOrderComparator();
  Companion_instance_8 = new Companion_8();
  manaScale = 12;
  cardWidth = 63;
  pictureWidth = 672.0;
  pictureHeight = 936.0;
  watermarkLeft = 50;
  watermarkTop = 585;
  manaPattern = 'patterns/mana.webp';
  manaSymbols = 'patterns/mana_symbols.webp';
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    defineProp(_, 'manaScale', get_manaScale, VOID, true);
    defineProp(_, 'cardWidth', get_cardWidth, VOID, true);
    defineProp(_, 'pictureWidth', get_pictureWidth, VOID, true);
    defineProp(_, 'pictureHeight', get_pictureHeight, VOID, true);
    defineProp(_, 'watermarkLeft', get_watermarkLeft, VOID, true);
    defineProp(_, 'watermarkTop', get_watermarkTop, VOID, true);
    defineProp(_, 'manaPattern', get_manaPattern, VOID, true);
    defineProp(_, 'manaSymbols', get_manaSymbols, VOID, true);
    _.Way = Way;
    _.CardLogo = CardLogo;
    _.FoilCard = FoilCard;
    _.parseCard = parseCard_0;
    _.treatmentsOf = treatmentsOf;
    _.isFoilPattern = isFoilPattern;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}(typeof globalThis['dev.foilcards:foild-core'] === 'undefined' ? {} : globalThis['dev.foilcards:foild-core']);
/**
 * Puts a canvas over the picture of a card on a page. Returns a function that shows a foil on it, unless current says by then
 * that the picture is for another card.
 */
async function cover(img, card, current = () => true) {
  const canvas = document.createElement("canvas");
  canvas.className = "foild-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const renderer = new FoilRenderer(canvas, await loadShaders());

  const listening = new AbortController();
  const size = new ResizeObserver(() => {
    if (!canvas.parentNode) end();
    else if (img.offsetWidth) renderer.resize(img.offsetWidth, img.offsetHeight);
  });
  function end() {
    size.disconnect();
    listening.abort();
    // Another canvas may have taken its place.
    if (canvas.parentNode) img.classList.remove("foild-hidden");
    canvas.remove();
  }
  canvas.addEventListener("webglcontextlost", end);

  let request = 0;
  return async (foil) => {
    const mine = ++request;
    const layer = await makeLayer(card, foil);
    // Another foil may have been picked in the meantime.
    if (mine !== request || !current() || renderer.gl.isContextLost()) return;
    renderer.show(layer);
    if (canvas.parentNode) return;
    img.after(canvas);
    img.classList.add("foild-hidden");
    size.observe(img);
    img.addEventListener("pointermove", (event) => renderer.leanToPointer(event, img), { signal: listening.signal });
    img.addEventListener("pointerleave", () => renderer.leanTo(0, 0), { signal: listening.signal });
  };
}
// Fetches cards and pictures and turns them into what the renderer draws.

/** The rules shared with the app, from Web.kt: which foil and which mask a card has, and where the foil shows. */
const foild = globalThis["dev.foilcards:foild-core"];

const API = "https://api.scryfall.com";

let nextRequest = 0;

/** Undefined when the file doesn't exist. Requests to Scryfall's API are spaced, because it locks out those that ask too quickly. */
async function load(url, options) {
  if (url.startsWith(API)) {
    const turn = Math.max(Date.now(), nextRequest);
    nextRequest = turn + (url.includes("/cards/search") ? 500 : 100);
    await new Promise((done) => setTimeout(done, turn - Date.now()));
  }
  const response = await fetch(url, { credentials: "omit", ...options });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response;
}

/** The card with this id, or this set and number, such as fdn/391. */
const cardObject = async (id) => (await load(`${API}/cards/${id.split("/").map(encodeURIComponent).join("/")}`))?.json();

/** Loads something once for all cards, or again after it failed. The page has its own function asset, which gives the address of a file. */
const once = (work) => {
  let loaded;
  return () => (loaded ??= work().catch((error) => {
    loaded = undefined;
    throw error;
  }));
};

const specialFrames = once(async () => (await load(asset("masks/frames.json"))).json());

async function readShaders() {
  const [vertex, fragment] = await Promise.all(["vert", "frag"].map(async (type) => (await load(asset(`shaders/foil.${type}`))).text()));
  return { vertex, fragment };
}

const loadShaders = once(readShaders);

/** The picture of a printing that looks the same without the foil pattern, for cards that need it. */
async function cleanPicture(card) {
  if (!card.twinSet) return undefined;
  const query = encodeURIComponent(`!"${card.name}" set:${card.twinSet}`);
  const found = await load(`${API}/cards/search?q=${query}&unique=prints`);
  return found && card.plainPicture((await found.json()).data);
}

/** What the promise brings, or undefined with a line in the console when it fails. For things a card can be shown without. */
const attempt = (problem, promise) => promise.catch((error) => {
  console.warn(`Foild: ${problem}:`, error);
  return undefined;
});

async function bitmap(url) {
  const file = await load(url);
  // Masks are numbers, not colours, so they must not be fitted to the screen.
  return file && createImageBitmap(await file.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
}

/** RGBA bytes of what draw paints on an empty canvas of this size. */
function painted(width, height, draw) {
  const context = new OffscreenCanvas(width, height).getContext("2d", { willReadFrequently: true });
  draw(context);
  return context.getImageData(0, 0, width, height).data;
}

/** A picture from the assets, or undefined when there is none: asking for a missing file fails instead of answering 404. */
const assetBitmap = (path) => bitmap(asset(path)).catch(() => undefined);

/** A picture from the assets, stretched to this size, or undefined when there is none. */
async function assetPixels(path, width, height) {
  const picture = await assetBitmap(path);
  return picture && painted(width, height, (context) => context.drawImage(picture, 0, 0, width, height));
}

/** The same as painted, for things placed by the pixels of Scryfall's large pictures. */
const paintedOnCard = (width, height, draw) => painted(width, height, (context) => {
  context.scale(width / foild.pictureWidth, height / foild.pictureHeight);
  draw(context);
});

/** The mana symbols: a pattern that repeats, starting from a random place. */
async function scatteredPixels(path, width, height) {
  const tile = await bitmap(asset(path));
  const scale = width / foild.cardWidth / foild.manaScale;
  return painted(width, height, (context) => {
    context.scale(scale, scale);
    context.translate(-Math.floor(Math.random() * tile.width), -Math.floor(Math.random() * tile.height));
    context.fillStyle = context.createPattern(tile, "repeat");
    context.fillRect(0, 0, 3 * tile.width, 3 * tile.height);
  });
}

/**
 * The same pattern in a new order for every card, made from only the five symbols. The same symbol never touches itself.
 * A page chooses this with the constant buildMana, which it has to define like the function asset.
 */
async function builtManaPixels(width, height) {
  const symbols = await bitmap(asset(foild.manaSymbols));
  const size = symbols.height, count = symbols.width / size;
  // How far apart the symbols are in patterns/mana.webp.
  const stepX = 156, stepY = 127.5;
  const scale = width / foild.cardWidth / foild.manaScale;
  const columns = Math.ceil(width / scale / stepX) + 2, rows = Math.ceil(height / scale / stepY) + 2;
  const picked = new Uint8Array(rows * columns);
  const left = -Math.random() * stepX - stepX / 2, top = -Math.random() * stepY - size / 2;
  return painted(width, height, (context) => {
    context.scale(scale, scale);
    for (let row = 0, i = 0; row < rows; row++) {
      const shifted = row % 2;
      for (let column = 0; column < columns; column++, i++) {
        const above = i - columns + (shifted ? 1 : -1);
        do picked[i] = Math.random() * count;
        while (column && picked[i] === picked[i - 1] || row && (picked[i] === picked[i - columns] || picked[i] === picked[above]));
        context.drawImage(symbols, picked[i] * size, 0, size, size, left + (column + shifted / 2) * stepX, top + row * stepY, size, size);
      }
    }
  });
}

/** Follows drawLogo in CardArt.kt. */
async function logoPixels(logo, width, height) {
  const file = await load(logo.url, { referrerPolicy: "no-referrer" });
  const svg = file && (await file.text());
  return svg && paintedOnCard(width, height, (context) => {
    context.fillStyle = "#fff";
    if (logo.ring) {
      const [x, y, inner, outer] = logo.ring;
      const circle = (radius) => {
        context.beginPath();
        context.arc(x, y, radius, 0, 2 * Math.PI);
      };
      circle(outer);
      context.fill();
      circle(inner);
      context.clip();
      context.globalCompositeOperation = "destination-out";
    }
    context.translate(logo.left, logo.top);
    context.scale(logo.scaleX, logo.scaleY);
    for (const path of svg.matchAll(/<path[^>]* d="([^"]+)"/g)) context.fill(new Path2D(path[1]));
  });
}

/** The symbol behind the rules text or the logo over the card, if it has one. */
function symbolPixels(card, width, height) {
  if (card.logo) return attempt("no logo", logoPixels(card.logo, width, height));
  return card.watermarkFile ? watermarkPixels(card.watermarkFile, width, height) : undefined;
}

async function watermarkPixels(path, width, height) {
  const picture = await assetBitmap(path);
  return picture && paintedOnCard(width, height, (context) => context.drawImage(picture, foild.watermarkLeft, foild.watermarkTop));
}

function patternPixels(card, foil, width, height) {
  const path = card.patternFile(foil);
  if (path === foild.manaPattern) return buildMana ? builtManaPixels(width, height) : scatteredPixels(path, width, height);
  return path && assetPixels(path, width, height);
}

/** A card with one treatment, ready to draw: { image, map, foil, marks }, both pictures as ImageData. */
async function makeLayer(anyCard, foil) {
  // Without a clean printing the card is shown with its own scan.
  const clean = await attempt("no clean picture", cleanPicture(anyCard));
  const picture = await bitmap(clean || anyCard.imageUrl);
  if (!picture) throw new Error("No picture");
  const { width, height } = picture;
  let image = painted(width, height, (context) => context.drawImage(picture, 0, 0));
  if (clean) image = anyCard.withOwnBorder(image, width, height);
  image = anyCard.withFoilStar(image, width, height, foil, Boolean(clean));
  if (anyCard.hasSerialPlate) {
    const scan = clean ? await attempt("no serial number", bitmap(anyCard.imageUrl)) : picture;
    if (scan) image = anyCard.withSerialPlate(image, painted(width, height, (context) => context.drawImage(scan, 0, 0, width, height)), width, height);
  }
  const card = anyCard.fitted(image, width, height);
  const [mask, pattern, watermark] = await Promise.all([
    assetPixels(card.maskFile(foil), width, height),
    patternPixels(card, foil, width, height),
    // Only the foil needs it: the print has it already.
    foil ? symbolPixels(card, width, height) : undefined,
  ]);
  const map = card.foilMap(image, width, height, foil, mask, pattern, watermark);
  // Step-and-compleat foil gets its marks drawn only over a picture that has none.
  return { image: new ImageData(image, width, height), map: new ImageData(map, width, height), foil, marks: Boolean(clean) };
}
// Draws a card with WebGL. The shaders are the ones of the Foild app. Follows FoilRenderer.kt.

/** How much wider than the card the canvas is on each side, in parts of the card. Leaning corners come closer and need room. */
const ROOM = 0.12;

/** A random place on the foil sheet to cut a card from: x, y and the angle of its strips, which lean up to 60 degrees from upright. */
const randomCut = () => [Math.random() * 100, Math.random() * 100, Math.PI * (0.5 + (Math.random() * 2 - 1) / 3)];

class FoilRenderer {
  /** Throws when the browser can't draw it. */
  constructor(canvas, shaders) {
    this.canvas = canvas;
    const gl = (this.gl = canvas.getContext("webgl2", { antialias: false, depth: false }));
    if (!gl) throw new Error("No WebGL 2");
    this.program = this.link(shaders);
    this.places = {};
    gl.useProgram(this.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.textures = [this.newTexture(0), this.newTexture(1)];
    gl.uniform1i(this.uniform("uCard"), 0);
    gl.uniform1i(this.uniform("uMap"), 1);
    gl.uniform1f(this.uniform("uLight"), 1);
    gl.uniform2f(this.uniform("uTurn"), 1, 0);
    this.cutFrom(randomCut());
    this.lean = [0, 0];
    this.target = [0, 0];
  }

  cutFrom([x, y, angle]) {
    this.gl.uniform2f(this.uniform("uOffset"), x, y);
    this.gl.uniform2f(this.uniform("uGrain"), Math.cos(angle), Math.sin(angle));
  }

  /** Takes what makeLayer returns. */
  show(layer) {
    const gl = this.gl;
    [layer.image, layer.map].forEach((picture, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, this.textures[unit]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
      gl.generateMipmap(gl.TEXTURE_2D);
    });
    gl.uniform1i(this.uniform("uFoil"), layer.foil);
    gl.uniform1i(this.uniform("uMarks"), layer.marks ? 1 : 0);
    this.draw();
  }

  /** Fits the canvas around a card of this size in CSS pixels. Whole pixels on every side keep the lettering sharp. */
  resize(width, height) {
    const canvas = this.canvas, room = Math.round(width * ROOM), density = Math.min(devicePixelRatio || 1, 2);
    const w = width + 2 * room, h = height + 2 * room;
    Object.assign(canvas.style, { left: `${-room}px`, top: `${-room}px`, width: `${w}px`, height: `${h}px` });
    canvas.width = Math.round(w * density);
    canvas.height = Math.round(h * density);
    this.gl.viewport(0, 0, canvas.width, canvas.height);
    this.gl.uniform2f(this.uniform("uFit"), width / w, height / h);
    this.draw();
  }

  /** Pushes the card down at a place, -1..1 on each axis with y up. The card gets there smoothly, and 0, 0 lays it flat. */
  leanTo(x, y) {
    this.target[0] = x;
    this.target[1] = y;
    if (!this.frame) this.start();
  }

  /** Pushes the card down where the pointer is. Its place on the element itself is right on turned cards too. */
  leanToPointer(event, element) {
    const place = (at, whole) => Math.min(Math.max(at / whole, 0), 1) * 2 - 1;
    this.leanTo(place(event.offsetX, element.offsetWidth), -place(event.offsetY, element.offsetHeight));
  }

  start() {
    let last = performance.now();
    const next = (now) => {
      // The same speed on every screen: 18 percent of the way in each sixtieth of a second.
      const share = 1 - Math.pow(0.82, Math.min(Math.max(now - last, 0), 100) / (1000 / 60));
      last = now;
      const { lean, target } = this;
      const done = Math.abs(target[0] - lean[0]) + Math.abs(target[1] - lean[1]) < 0.002;
      for (let i = 0; i < 2; i++) lean[i] = done ? target[i] : lean[i] + (target[i] - lean[i]) * share;
      this.draw();
      this.frame = done ? 0 : requestAnimationFrame(next);
    };
    this.frame = requestAnimationFrame(next);
  }

  draw() {
    const gl = this.gl, [x, y] = this.lean;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(this.uniform("uLean"), x, y);
    // The light stays where it is while the card moves under it.
    gl.uniform2f(this.uniform("uTilt"), -x, -y);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  uniform(name) {
    return (this.places[name] ??= this.gl.getUniformLocation(this.program, name));
  }

  newTexture(unit) {
    const gl = this.gl, texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  link({ vertex, fragment }) {
    const gl = this.gl, program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    return program;
  }
}
// Draws the foil of a card over its picture. Loaded by foild.js.

const HOME = document.currentScript.src;
const asset = (path) => new URL("assets/" + path, HOME).href;
const buildMana = true;

globalThis["Foild:viewer"] = async (element, current) => {
  const { printing } = element;
  const [json, frames] = await Promise.all([printing && cardObject(printing), specialFrames()]);
  if (!current()) return;
  const card = json && foild.parseCard(json, frames, element.getAttribute("side") === "back");
  if (!card) {
    element.label("Card not found", false);
    element.dispatchEvent(new Event("foild-missing", { bubbles: true }));
    return;
  }
  const { picture } = element, { treatments } = card;
  Object.assign(picture, { src: card.imageUrl, alt: card.name });
  await picture.decode();
  if (!current()) return;
  picture.hidden = false;
  element.closed.hidden = true;
  Object.assign(element, { cardName: card.name, treatments: treatments.map(({ label }) => label) });
  element.dispatchEvent(new Event("foild-card", { bubbles: true }));

  if (!treatments.length) return;
  const draw = await attempt("no foil", cover(picture, card, current));
  if (!draw || !current()) return;
  const show = (picked) => {
    element.picked = picked;
    const next = (picked + 1) % treatments.length;
    element.switch.textContent = "\u2726 " + treatments[picked].label;
    element.switch.title = `Show as ${treatments[next].label}`;
    element.switch.onclick = () => show(next);
    return attempt("no foil", draw(treatments[picked].foil));
  };
  element.switch.hidden = !element.hasAttribute("switch") || treatments.length < 2;
  const wanted = element.getAttribute("foil")?.toLowerCase();
  await show(element.picked ?? Math.max(treatments.findIndex(({ label }) => label.toLowerCase() === wanted), 0));
};
})();
