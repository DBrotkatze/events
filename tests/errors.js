'use strict';
var assert = require('assert');
var EventEmitter = require('../');

var EE = new EventEmitter();

function checkUnhandled(value, description) {
  assert.throws(function () {
    EE.emit('error', value);
  }, function (err) {
    return err.context === value &&
      err.message === 'Unhandled error. (' + description + ')';
  });
}

checkUnhandled('Accepts a string', 'Accepts a string');
checkUnhandled({ message: 'Error!' }, 'Error!');
checkUnhandled(0, '0');
checkUnhandled(false, 'false');
checkUnhandled(null, 'null');
checkUnhandled(Object.create(null), '[object Object]');

if (typeof Symbol === 'function')
  checkUnhandled(Symbol('key'), 'Symbol(key)');

assert.throws(function () {
  EE.emit('error');
}, /^Error: Unhandled error\.$/);

var original = new Error('original');
assert.throws(function () {
  EE.emit('error', original);
}, function (err) {
  return err === original;
});
