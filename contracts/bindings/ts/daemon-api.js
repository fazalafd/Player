/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
var $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $TypeError = $util.global.TypeError, $String = $util.global.String, $Number = $util.global.Number, $Boolean = $util.global.Boolean, $parseInt = $util.global.parseInt, $BigInt = $util.global.BigInt, $Array = $util.global.Array;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.android = (function() {

    /**
     * Namespace android.
     * @exports android
     * @namespace
     */
    var android = {};

    android.player = (function() {

        /**
         * Namespace player.
         * @memberof android
         * @namespace
         */
        var player = {};

        player.daemon = (function() {

            /**
             * Namespace daemon.
             * @memberof android.player
             * @namespace
             */
            var daemon = {};

            /**
             * InstanceMode enum.
             * @name android.player.daemon.InstanceMode
             * @enum {number}
             * @property {number} INSTANCE_MODE_UNSPECIFIED=0 INSTANCE_MODE_UNSPECIFIED value
             * @property {number} INSTANCE_MODE_PHONE=1 INSTANCE_MODE_PHONE value
             * @property {number} INSTANCE_MODE_TABLET=2 INSTANCE_MODE_TABLET value
             * @property {number} INSTANCE_MODE_WINDOWED=3 INSTANCE_MODE_WINDOWED value
             * @property {number} INSTANCE_MODE_FULLSCREEN=4 INSTANCE_MODE_FULLSCREEN value
             * @property {number} INSTANCE_MODE_HEADLESS=5 INSTANCE_MODE_HEADLESS value
             */
            daemon.InstanceMode = (function() {
                var valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "INSTANCE_MODE_UNSPECIFIED"] = 0;
                values[valuesById[1] = "INSTANCE_MODE_PHONE"] = 1;
                values[valuesById[2] = "INSTANCE_MODE_TABLET"] = 2;
                values[valuesById[3] = "INSTANCE_MODE_WINDOWED"] = 3;
                values[valuesById[4] = "INSTANCE_MODE_FULLSCREEN"] = 4;
                values[valuesById[5] = "INSTANCE_MODE_HEADLESS"] = 5;
                return values;
            })();

            /**
             * InstanceState enum.
             * @name android.player.daemon.InstanceState
             * @enum {number}
             * @property {number} INSTANCE_STATE_UNKNOWN=0 INSTANCE_STATE_UNKNOWN value
             * @property {number} INSTANCE_STATE_CREATED=1 INSTANCE_STATE_CREATED value
             * @property {number} INSTANCE_STATE_RUNNING=2 INSTANCE_STATE_RUNNING value
             * @property {number} INSTANCE_STATE_FROZEN=3 INSTANCE_STATE_FROZEN value
             * @property {number} INSTANCE_STATE_DESTROYED=4 INSTANCE_STATE_DESTROYED value
             * @property {number} INSTANCE_STATE_ERROR=5 INSTANCE_STATE_ERROR value
             */
            daemon.InstanceState = (function() {
                var valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "INSTANCE_STATE_UNKNOWN"] = 0;
                values[valuesById[1] = "INSTANCE_STATE_CREATED"] = 1;
                values[valuesById[2] = "INSTANCE_STATE_RUNNING"] = 2;
                values[valuesById[3] = "INSTANCE_STATE_FROZEN"] = 3;
                values[valuesById[4] = "INSTANCE_STATE_DESTROYED"] = 4;
                values[valuesById[5] = "INSTANCE_STATE_ERROR"] = 5;
                return values;
            })();

            /**
             * Orientation enum.
             * @name android.player.daemon.Orientation
             * @enum {number}
             * @property {number} ORIENTATION_UNSPECIFIED=0 ORIENTATION_UNSPECIFIED value
             * @property {number} ORIENTATION_PORTRAIT=1 ORIENTATION_PORTRAIT value
             * @property {number} ORIENTATION_LANDSCAPE=2 ORIENTATION_LANDSCAPE value
             * @property {number} ORIENTATION_REVERSE_PORTRAIT=3 ORIENTATION_REVERSE_PORTRAIT value
             * @property {number} ORIENTATION_REVERSE_LANDSCAPE=4 ORIENTATION_REVERSE_LANDSCAPE value
             */
            daemon.Orientation = (function() {
                var valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "ORIENTATION_UNSPECIFIED"] = 0;
                values[valuesById[1] = "ORIENTATION_PORTRAIT"] = 1;
                values[valuesById[2] = "ORIENTATION_LANDSCAPE"] = 2;
                values[valuesById[3] = "ORIENTATION_REVERSE_PORTRAIT"] = 3;
                values[valuesById[4] = "ORIENTATION_REVERSE_LANDSCAPE"] = 4;
                return values;
            })();

            /**
             * ProxyType enum.
             * @name android.player.daemon.ProxyType
             * @enum {number}
             * @property {number} PROXY_TYPE_NONE=0 PROXY_TYPE_NONE value
             * @property {number} PROXY_TYPE_HTTP=1 PROXY_TYPE_HTTP value
             * @property {number} PROXY_TYPE_HTTPS=2 PROXY_TYPE_HTTPS value
             * @property {number} PROXY_TYPE_SOCKS4=3 PROXY_TYPE_SOCKS4 value
             * @property {number} PROXY_TYPE_SOCKS5=4 PROXY_TYPE_SOCKS5 value
             * @property {number} PROXY_TYPE_SOCKS5_PASSWORD=5 PROXY_TYPE_SOCKS5_PASSWORD value
             */
            daemon.ProxyType = (function() {
                var valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "PROXY_TYPE_NONE"] = 0;
                values[valuesById[1] = "PROXY_TYPE_HTTP"] = 1;
                values[valuesById[2] = "PROXY_TYPE_HTTPS"] = 2;
                values[valuesById[3] = "PROXY_TYPE_SOCKS4"] = 3;
                values[valuesById[4] = "PROXY_TYPE_SOCKS5"] = 4;
                values[valuesById[5] = "PROXY_TYPE_SOCKS5_PASSWORD"] = 5;
                return values;
            })();

            /**
             * DnsMode enum.
             * @name android.player.daemon.DnsMode
             * @enum {number}
             * @property {number} DNS_MODE_SYSTEM=0 DNS_MODE_SYSTEM value
             * @property {number} DNS_MODE_PROXY=1 DNS_MODE_PROXY value
             * @property {number} DNS_MODE_CUSTOM=2 DNS_MODE_CUSTOM value
             */
            daemon.DnsMode = (function() {
                var valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "DNS_MODE_SYSTEM"] = 0;
                values[valuesById[1] = "DNS_MODE_PROXY"] = 1;
                values[valuesById[2] = "DNS_MODE_CUSTOM"] = 2;
                return values;
            })();

            daemon.ProxyConfig = (function() {

                /**
                 * Properties of a ProxyConfig.
                 * @typedef {Object} android.player.daemon.ProxyConfig.$Properties
                 * @property {android.player.daemon.ProxyType|null} [type] ProxyConfig type
                 * @property {string|null} [host] ProxyConfig host
                 * @property {number|null} [port] ProxyConfig port
                 * @property {string|null} [username] ProxyConfig username
                 * @property {string|null} [password] ProxyConfig password
                 * @property {android.player.daemon.DnsMode|null} [dns_mode] ProxyConfig dns_mode
                 * @property {boolean|null} [kill_switch] ProxyConfig kill_switch
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a ProxyConfig.
                 * @memberof android.player.daemon
                 * @interface IProxyConfig
                 * @augments android.player.daemon.ProxyConfig.$Properties
                 * @deprecated Use android.player.daemon.ProxyConfig.$Properties instead.
                 */

                /**
                 * Shape of a ProxyConfig.
                 * @typedef {android.player.daemon.ProxyConfig.$Properties} android.player.daemon.ProxyConfig.$Shape
                 */

                /**
                 * Constructs a new ProxyConfig.
                 * @memberof android.player.daemon
                 * @classdesc Represents a ProxyConfig.
                 * @constructor
                 * @param {android.player.daemon.ProxyConfig.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var ProxyConfig = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * ProxyConfig type.
                 * @member {android.player.daemon.ProxyType} type
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 */
                ProxyConfig.prototype.type = 0;

                /**
                 * ProxyConfig host.
                 * @member {string} host
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 */
                ProxyConfig.prototype.host = "";

                /**
                 * ProxyConfig port.
                 * @member {number} port
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 */
                ProxyConfig.prototype.port = 0;

                /**
                 * ProxyConfig username.
                 * @member {string} username
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 */
                ProxyConfig.prototype.username = "";

                /**
                 * ProxyConfig password.
                 * @member {string} password
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 */
                ProxyConfig.prototype.password = "";

                /**
                 * ProxyConfig dns_mode.
                 * @member {android.player.daemon.DnsMode} dns_mode
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 */
                ProxyConfig.prototype.dns_mode = 0;

                /**
                 * ProxyConfig kill_switch.
                 * @member {boolean} kill_switch
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 */
                ProxyConfig.prototype.kill_switch = false;

                /**
                 * Creates a new ProxyConfig instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {android.player.daemon.ProxyConfig.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.ProxyConfig} ProxyConfig instance
                 * @type {{
                 *   (properties: android.player.daemon.ProxyConfig.$Shape): android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape;
                 *   (properties?: android.player.daemon.ProxyConfig.$Properties): android.player.daemon.ProxyConfig;
                 * }}
                 */
                ProxyConfig.create = function(properties) {
                    return new ProxyConfig(properties);
                };

                /**
                 * Encodes the specified ProxyConfig message. Does not implicitly {@link android.player.daemon.ProxyConfig.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {android.player.daemon.ProxyConfig.$Properties} message ProxyConfig message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ProxyConfig.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
                    if (message.host != null && $Object.hasOwnProperty.call(message, "host") && message.host !== "")
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.host);
                    if (message.port != null && $Object.hasOwnProperty.call(message, "port") && message.port !== 0)
                        writer.uint32(/* id 3, wireType 0 =*/24).int32(message.port);
                    if (message.username != null && $Object.hasOwnProperty.call(message, "username") && message.username !== "")
                        writer.uint32(/* id 4, wireType 2 =*/34).string(message.username);
                    if (message.password != null && $Object.hasOwnProperty.call(message, "password") && message.password !== "")
                        writer.uint32(/* id 5, wireType 2 =*/42).string(message.password);
                    if (message.dns_mode != null && $Object.hasOwnProperty.call(message, "dns_mode") && message.dns_mode !== 0)
                        writer.uint32(/* id 6, wireType 0 =*/48).int32(message.dns_mode);
                    if (message.kill_switch != null && $Object.hasOwnProperty.call(message, "kill_switch") && message.kill_switch !== false)
                        writer.uint32(/* id 7, wireType 0 =*/56).bool(message.kill_switch);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified ProxyConfig message, length delimited. Does not implicitly {@link android.player.daemon.ProxyConfig.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {android.player.daemon.ProxyConfig.$Properties} message ProxyConfig message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ProxyConfig.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a ProxyConfig message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape} ProxyConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ProxyConfig.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.ProxyConfig();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.type = value;
                                else
                                    delete message.type;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.host = value;
                                else
                                    delete message.host;
                                continue;
                            }
                        case 3: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.port = value;
                                else
                                    delete message.port;
                                continue;
                            }
                        case 4: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.username = value;
                                else
                                    delete message.username;
                                continue;
                            }
                        case 5: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.password = value;
                                else
                                    delete message.password;
                                continue;
                            }
                        case 6: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.dns_mode = value;
                                else
                                    delete message.dns_mode;
                                continue;
                            }
                        case 7: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.bool())
                                    message.kill_switch = value;
                                else
                                    delete message.kill_switch;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a ProxyConfig message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape} ProxyConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ProxyConfig.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a ProxyConfig message.
                 * @function verify
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ProxyConfig.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                        if (typeof message.type !== "number" || (message.type | 0) !== message.type)
                            return "type: enum value expected";
                    if (message.host != null && $Object.hasOwnProperty.call(message, "host"))
                        if (!$util.isString(message.host))
                            return "host: string expected";
                    if (message.port != null && $Object.hasOwnProperty.call(message, "port"))
                        if (!$util.isInteger(message.port))
                            return "port: integer expected";
                    if (message.username != null && $Object.hasOwnProperty.call(message, "username"))
                        if (!$util.isString(message.username))
                            return "username: string expected";
                    if (message.password != null && $Object.hasOwnProperty.call(message, "password"))
                        if (!$util.isString(message.password))
                            return "password: string expected";
                    if (message.dns_mode != null && $Object.hasOwnProperty.call(message, "dns_mode"))
                        if (typeof message.dns_mode !== "number" || (message.dns_mode | 0) !== message.dns_mode)
                            return "dns_mode: enum value expected";
                    if (message.kill_switch != null && $Object.hasOwnProperty.call(message, "kill_switch"))
                        if (typeof message.kill_switch !== "boolean")
                            return "kill_switch: boolean expected";
                    return null;
                };

                /**
                 * Creates a ProxyConfig message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.ProxyConfig} ProxyConfig
                 */
                ProxyConfig.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.ProxyConfig)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.ProxyConfig: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.ProxyConfig();
                    if (object.type !== 0 && (typeof object.type !== "string" || $root.android.player.daemon.ProxyType[object.type] !== 0))
                        switch (object.type) {
                        case "PROXY_TYPE_NONE":
                        case 0:
                            message.type = 0;
                            break;
                        case "PROXY_TYPE_HTTP":
                        case 1:
                            message.type = 1;
                            break;
                        case "PROXY_TYPE_HTTPS":
                        case 2:
                            message.type = 2;
                            break;
                        case "PROXY_TYPE_SOCKS4":
                        case 3:
                            message.type = 3;
                            break;
                        case "PROXY_TYPE_SOCKS5":
                        case 4:
                            message.type = 4;
                            break;
                        case "PROXY_TYPE_SOCKS5_PASSWORD":
                        case 5:
                            message.type = 5;
                            break;
                        default:
                            if (typeof object.type === "number" && (object.type | 0) === object.type)
                                message.type = object.type;
                        }
                    if (object.host != null)
                        if (typeof object.host !== "string" || object.host.length)
                            message.host = $String(object.host);
                    if (object.port != null)
                        if ($Number(object.port) !== 0)
                            message.port = object.port | 0;
                    if (object.username != null)
                        if (typeof object.username !== "string" || object.username.length)
                            message.username = $String(object.username);
                    if (object.password != null)
                        if (typeof object.password !== "string" || object.password.length)
                            message.password = $String(object.password);
                    if (object.dns_mode !== 0 && (typeof object.dns_mode !== "string" || $root.android.player.daemon.DnsMode[object.dns_mode] !== 0))
                        switch (object.dns_mode) {
                        case "DNS_MODE_SYSTEM":
                        case 0:
                            message.dns_mode = 0;
                            break;
                        case "DNS_MODE_PROXY":
                        case 1:
                            message.dns_mode = 1;
                            break;
                        case "DNS_MODE_CUSTOM":
                        case 2:
                            message.dns_mode = 2;
                            break;
                        default:
                            if (typeof object.dns_mode === "number" && (object.dns_mode | 0) === object.dns_mode)
                                message.dns_mode = object.dns_mode;
                        }
                    if (object.kill_switch != null)
                        if (object.kill_switch)
                            message.kill_switch = $Boolean(object.kill_switch);
                    return message;
                };

                /**
                 * Creates a plain object from a ProxyConfig message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {android.player.daemon.ProxyConfig} message ProxyConfig
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ProxyConfig.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.type = options.enums === $String ? "PROXY_TYPE_NONE" : 0;
                        object.host = "";
                        object.port = 0;
                        object.username = "";
                        object.password = "";
                        object.dns_mode = options.enums === $String ? "DNS_MODE_SYSTEM" : 0;
                        object.kill_switch = false;
                    }
                    if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                        object.type = options.enums === $String ? $root.android.player.daemon.ProxyType[message.type] === $undefined ? message.type : $root.android.player.daemon.ProxyType[message.type] : message.type;
                    if (message.host != null && $Object.hasOwnProperty.call(message, "host"))
                        object.host = message.host;
                    if (message.port != null && $Object.hasOwnProperty.call(message, "port"))
                        object.port = message.port;
                    if (message.username != null && $Object.hasOwnProperty.call(message, "username"))
                        object.username = message.username;
                    if (message.password != null && $Object.hasOwnProperty.call(message, "password"))
                        object.password = message.password;
                    if (message.dns_mode != null && $Object.hasOwnProperty.call(message, "dns_mode"))
                        object.dns_mode = options.enums === $String ? $root.android.player.daemon.DnsMode[message.dns_mode] === $undefined ? message.dns_mode : $root.android.player.daemon.DnsMode[message.dns_mode] : message.dns_mode;
                    if (message.kill_switch != null && $Object.hasOwnProperty.call(message, "kill_switch"))
                        object.kill_switch = message.kill_switch;
                    return object;
                };

                /**
                 * Converts this ProxyConfig to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.ProxyConfig
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ProxyConfig.prototype.toJSON = function() {
                    return ProxyConfig.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for ProxyConfig
                 * @function getTypeUrl
                 * @memberof android.player.daemon.ProxyConfig
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                ProxyConfig.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.ProxyConfig";
                };

                return ProxyConfig;
            })();

            daemon.CpuLimit = (function() {

                /**
                 * Properties of a CpuLimit.
                 * @typedef {Object} android.player.daemon.CpuLimit.$Properties
                 * @property {number|null} [cores] CpuLimit cores
                 * @property {number|null} [percent] CpuLimit percent
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a CpuLimit.
                 * @memberof android.player.daemon
                 * @interface ICpuLimit
                 * @augments android.player.daemon.CpuLimit.$Properties
                 * @deprecated Use android.player.daemon.CpuLimit.$Properties instead.
                 */

                /**
                 * Shape of a CpuLimit.
                 * @typedef {android.player.daemon.CpuLimit.$Properties} android.player.daemon.CpuLimit.$Shape
                 */

                /**
                 * Constructs a new CpuLimit.
                 * @memberof android.player.daemon
                 * @classdesc Represents a CpuLimit.
                 * @constructor
                 * @param {android.player.daemon.CpuLimit.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var CpuLimit = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * CpuLimit cores.
                 * @member {number} cores
                 * @memberof android.player.daemon.CpuLimit
                 * @instance
                 */
                CpuLimit.prototype.cores = 0;

                /**
                 * CpuLimit percent.
                 * @member {number} percent
                 * @memberof android.player.daemon.CpuLimit
                 * @instance
                 */
                CpuLimit.prototype.percent = 0;

                /**
                 * Creates a new CpuLimit instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {android.player.daemon.CpuLimit.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.CpuLimit} CpuLimit instance
                 * @type {{
                 *   (properties: android.player.daemon.CpuLimit.$Shape): android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape;
                 *   (properties?: android.player.daemon.CpuLimit.$Properties): android.player.daemon.CpuLimit;
                 * }}
                 */
                CpuLimit.create = function(properties) {
                    return new CpuLimit(properties);
                };

                /**
                 * Encodes the specified CpuLimit message. Does not implicitly {@link android.player.daemon.CpuLimit.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {android.player.daemon.CpuLimit.$Properties} message CpuLimit message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CpuLimit.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.cores != null && $Object.hasOwnProperty.call(message, "cores") && message.cores !== 0)
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cores);
                    if (message.percent != null && $Object.hasOwnProperty.call(message, "percent") && message.percent !== 0)
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.percent);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified CpuLimit message, length delimited. Does not implicitly {@link android.player.daemon.CpuLimit.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {android.player.daemon.CpuLimit.$Properties} message CpuLimit message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CpuLimit.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a CpuLimit message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape} CpuLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CpuLimit.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.CpuLimit();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.cores = value;
                                else
                                    delete message.cores;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.percent = value;
                                else
                                    delete message.percent;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a CpuLimit message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape} CpuLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CpuLimit.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a CpuLimit message.
                 * @function verify
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                CpuLimit.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.cores != null && $Object.hasOwnProperty.call(message, "cores"))
                        if (!$util.isInteger(message.cores))
                            return "cores: integer expected";
                    if (message.percent != null && $Object.hasOwnProperty.call(message, "percent"))
                        if (!$util.isInteger(message.percent))
                            return "percent: integer expected";
                    return null;
                };

                /**
                 * Creates a CpuLimit message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.CpuLimit} CpuLimit
                 */
                CpuLimit.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.CpuLimit)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.CpuLimit: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.CpuLimit();
                    if (object.cores != null)
                        if ($Number(object.cores) !== 0)
                            message.cores = object.cores | 0;
                    if (object.percent != null)
                        if ($Number(object.percent) !== 0)
                            message.percent = object.percent | 0;
                    return message;
                };

                /**
                 * Creates a plain object from a CpuLimit message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {android.player.daemon.CpuLimit} message CpuLimit
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                CpuLimit.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.cores = 0;
                        object.percent = 0;
                    }
                    if (message.cores != null && $Object.hasOwnProperty.call(message, "cores"))
                        object.cores = message.cores;
                    if (message.percent != null && $Object.hasOwnProperty.call(message, "percent"))
                        object.percent = message.percent;
                    return object;
                };

                /**
                 * Converts this CpuLimit to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.CpuLimit
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                CpuLimit.prototype.toJSON = function() {
                    return CpuLimit.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for CpuLimit
                 * @function getTypeUrl
                 * @memberof android.player.daemon.CpuLimit
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                CpuLimit.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.CpuLimit";
                };

                return CpuLimit;
            })();

            daemon.RamLimit = (function() {

                /**
                 * Properties of a RamLimit.
                 * @typedef {Object} android.player.daemon.RamLimit.$Properties
                 * @property {number|null} [max_mb] RamLimit max_mb
                 * @property {number|null} [swappiness] RamLimit swappiness
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a RamLimit.
                 * @memberof android.player.daemon
                 * @interface IRamLimit
                 * @augments android.player.daemon.RamLimit.$Properties
                 * @deprecated Use android.player.daemon.RamLimit.$Properties instead.
                 */

                /**
                 * Shape of a RamLimit.
                 * @typedef {android.player.daemon.RamLimit.$Properties} android.player.daemon.RamLimit.$Shape
                 */

                /**
                 * Constructs a new RamLimit.
                 * @memberof android.player.daemon
                 * @classdesc Represents a RamLimit.
                 * @constructor
                 * @param {android.player.daemon.RamLimit.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var RamLimit = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * RamLimit max_mb.
                 * @member {number} max_mb
                 * @memberof android.player.daemon.RamLimit
                 * @instance
                 */
                RamLimit.prototype.max_mb = 0;

                /**
                 * RamLimit swappiness.
                 * @member {number} swappiness
                 * @memberof android.player.daemon.RamLimit
                 * @instance
                 */
                RamLimit.prototype.swappiness = 0;

                /**
                 * Creates a new RamLimit instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {android.player.daemon.RamLimit.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.RamLimit} RamLimit instance
                 * @type {{
                 *   (properties: android.player.daemon.RamLimit.$Shape): android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape;
                 *   (properties?: android.player.daemon.RamLimit.$Properties): android.player.daemon.RamLimit;
                 * }}
                 */
                RamLimit.create = function(properties) {
                    return new RamLimit(properties);
                };

                /**
                 * Encodes the specified RamLimit message. Does not implicitly {@link android.player.daemon.RamLimit.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {android.player.daemon.RamLimit.$Properties} message RamLimit message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RamLimit.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.max_mb != null && $Object.hasOwnProperty.call(message, "max_mb") && message.max_mb !== 0)
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.max_mb);
                    if (message.swappiness != null && $Object.hasOwnProperty.call(message, "swappiness") && message.swappiness !== 0)
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.swappiness);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified RamLimit message, length delimited. Does not implicitly {@link android.player.daemon.RamLimit.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {android.player.daemon.RamLimit.$Properties} message RamLimit message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RamLimit.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a RamLimit message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape} RamLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RamLimit.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.RamLimit();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.max_mb = value;
                                else
                                    delete message.max_mb;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.swappiness = value;
                                else
                                    delete message.swappiness;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a RamLimit message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape} RamLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RamLimit.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a RamLimit message.
                 * @function verify
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                RamLimit.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.max_mb != null && $Object.hasOwnProperty.call(message, "max_mb"))
                        if (!$util.isInteger(message.max_mb))
                            return "max_mb: integer expected";
                    if (message.swappiness != null && $Object.hasOwnProperty.call(message, "swappiness"))
                        if (!$util.isInteger(message.swappiness))
                            return "swappiness: integer expected";
                    return null;
                };

                /**
                 * Creates a RamLimit message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.RamLimit} RamLimit
                 */
                RamLimit.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.RamLimit)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.RamLimit: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.RamLimit();
                    if (object.max_mb != null)
                        if ($Number(object.max_mb) !== 0)
                            message.max_mb = object.max_mb | 0;
                    if (object.swappiness != null)
                        if ($Number(object.swappiness) !== 0)
                            message.swappiness = object.swappiness | 0;
                    return message;
                };

                /**
                 * Creates a plain object from a RamLimit message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {android.player.daemon.RamLimit} message RamLimit
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                RamLimit.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.max_mb = 0;
                        object.swappiness = 0;
                    }
                    if (message.max_mb != null && $Object.hasOwnProperty.call(message, "max_mb"))
                        object.max_mb = message.max_mb;
                    if (message.swappiness != null && $Object.hasOwnProperty.call(message, "swappiness"))
                        object.swappiness = message.swappiness;
                    return object;
                };

                /**
                 * Converts this RamLimit to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.RamLimit
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                RamLimit.prototype.toJSON = function() {
                    return RamLimit.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for RamLimit
                 * @function getTypeUrl
                 * @memberof android.player.daemon.RamLimit
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                RamLimit.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.RamLimit";
                };

                return RamLimit;
            })();

            daemon.MobileProfile = (function() {

                /**
                 * Properties of a MobileProfile.
                 * @typedef {Object} android.player.daemon.MobileProfile.$Properties
                 * @property {string|null} [model_preset] MobileProfile model_preset
                 * @property {number|null} [width] MobileProfile width
                 * @property {number|null} [height] MobileProfile height
                 * @property {number|null} [dpi] MobileProfile dpi
                 * @property {number|null} [refresh_hz] MobileProfile refresh_hz
                 * @property {android.player.daemon.Orientation|null} [orientation] MobileProfile orientation
                 * @property {boolean|null} [match_proxy_locale] MobileProfile match_proxy_locale
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a MobileProfile.
                 * @memberof android.player.daemon
                 * @interface IMobileProfile
                 * @augments android.player.daemon.MobileProfile.$Properties
                 * @deprecated Use android.player.daemon.MobileProfile.$Properties instead.
                 */

                /**
                 * Shape of a MobileProfile.
                 * @typedef {android.player.daemon.MobileProfile.$Properties} android.player.daemon.MobileProfile.$Shape
                 */

                /**
                 * Constructs a new MobileProfile.
                 * @memberof android.player.daemon
                 * @classdesc Represents a MobileProfile.
                 * @constructor
                 * @param {android.player.daemon.MobileProfile.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var MobileProfile = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * MobileProfile model_preset.
                 * @member {string} model_preset
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 */
                MobileProfile.prototype.model_preset = "";

                /**
                 * MobileProfile width.
                 * @member {number} width
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 */
                MobileProfile.prototype.width = 0;

                /**
                 * MobileProfile height.
                 * @member {number} height
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 */
                MobileProfile.prototype.height = 0;

                /**
                 * MobileProfile dpi.
                 * @member {number} dpi
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 */
                MobileProfile.prototype.dpi = 0;

                /**
                 * MobileProfile refresh_hz.
                 * @member {number} refresh_hz
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 */
                MobileProfile.prototype.refresh_hz = 0;

                /**
                 * MobileProfile orientation.
                 * @member {android.player.daemon.Orientation} orientation
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 */
                MobileProfile.prototype.orientation = 0;

                /**
                 * MobileProfile match_proxy_locale.
                 * @member {boolean} match_proxy_locale
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 */
                MobileProfile.prototype.match_proxy_locale = false;

                /**
                 * Creates a new MobileProfile instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {android.player.daemon.MobileProfile.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.MobileProfile} MobileProfile instance
                 * @type {{
                 *   (properties: android.player.daemon.MobileProfile.$Shape): android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape;
                 *   (properties?: android.player.daemon.MobileProfile.$Properties): android.player.daemon.MobileProfile;
                 * }}
                 */
                MobileProfile.create = function(properties) {
                    return new MobileProfile(properties);
                };

                /**
                 * Encodes the specified MobileProfile message. Does not implicitly {@link android.player.daemon.MobileProfile.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {android.player.daemon.MobileProfile.$Properties} message MobileProfile message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                MobileProfile.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.model_preset != null && $Object.hasOwnProperty.call(message, "model_preset") && message.model_preset !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.model_preset);
                    if (message.width != null && $Object.hasOwnProperty.call(message, "width") && message.width !== 0)
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.width);
                    if (message.height != null && $Object.hasOwnProperty.call(message, "height") && message.height !== 0)
                        writer.uint32(/* id 3, wireType 0 =*/24).int32(message.height);
                    if (message.dpi != null && $Object.hasOwnProperty.call(message, "dpi") && message.dpi !== 0)
                        writer.uint32(/* id 4, wireType 0 =*/32).int32(message.dpi);
                    if (message.refresh_hz != null && $Object.hasOwnProperty.call(message, "refresh_hz") && message.refresh_hz !== 0)
                        writer.uint32(/* id 5, wireType 0 =*/40).int32(message.refresh_hz);
                    if (message.orientation != null && $Object.hasOwnProperty.call(message, "orientation") && message.orientation !== 0)
                        writer.uint32(/* id 6, wireType 0 =*/48).int32(message.orientation);
                    if (message.match_proxy_locale != null && $Object.hasOwnProperty.call(message, "match_proxy_locale") && message.match_proxy_locale !== false)
                        writer.uint32(/* id 7, wireType 0 =*/56).bool(message.match_proxy_locale);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified MobileProfile message, length delimited. Does not implicitly {@link android.player.daemon.MobileProfile.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {android.player.daemon.MobileProfile.$Properties} message MobileProfile message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                MobileProfile.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a MobileProfile message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape} MobileProfile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                MobileProfile.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.MobileProfile();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.model_preset = value;
                                else
                                    delete message.model_preset;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.width = value;
                                else
                                    delete message.width;
                                continue;
                            }
                        case 3: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.height = value;
                                else
                                    delete message.height;
                                continue;
                            }
                        case 4: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.dpi = value;
                                else
                                    delete message.dpi;
                                continue;
                            }
                        case 5: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.refresh_hz = value;
                                else
                                    delete message.refresh_hz;
                                continue;
                            }
                        case 6: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.orientation = value;
                                else
                                    delete message.orientation;
                                continue;
                            }
                        case 7: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.bool())
                                    message.match_proxy_locale = value;
                                else
                                    delete message.match_proxy_locale;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a MobileProfile message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape} MobileProfile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                MobileProfile.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a MobileProfile message.
                 * @function verify
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                MobileProfile.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.model_preset != null && $Object.hasOwnProperty.call(message, "model_preset"))
                        if (!$util.isString(message.model_preset))
                            return "model_preset: string expected";
                    if (message.width != null && $Object.hasOwnProperty.call(message, "width"))
                        if (!$util.isInteger(message.width))
                            return "width: integer expected";
                    if (message.height != null && $Object.hasOwnProperty.call(message, "height"))
                        if (!$util.isInteger(message.height))
                            return "height: integer expected";
                    if (message.dpi != null && $Object.hasOwnProperty.call(message, "dpi"))
                        if (!$util.isInteger(message.dpi))
                            return "dpi: integer expected";
                    if (message.refresh_hz != null && $Object.hasOwnProperty.call(message, "refresh_hz"))
                        if (!$util.isInteger(message.refresh_hz))
                            return "refresh_hz: integer expected";
                    if (message.orientation != null && $Object.hasOwnProperty.call(message, "orientation"))
                        if (typeof message.orientation !== "number" || (message.orientation | 0) !== message.orientation)
                            return "orientation: enum value expected";
                    if (message.match_proxy_locale != null && $Object.hasOwnProperty.call(message, "match_proxy_locale"))
                        if (typeof message.match_proxy_locale !== "boolean")
                            return "match_proxy_locale: boolean expected";
                    return null;
                };

                /**
                 * Creates a MobileProfile message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.MobileProfile} MobileProfile
                 */
                MobileProfile.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.MobileProfile)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.MobileProfile: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.MobileProfile();
                    if (object.model_preset != null)
                        if (typeof object.model_preset !== "string" || object.model_preset.length)
                            message.model_preset = $String(object.model_preset);
                    if (object.width != null)
                        if ($Number(object.width) !== 0)
                            message.width = object.width | 0;
                    if (object.height != null)
                        if ($Number(object.height) !== 0)
                            message.height = object.height | 0;
                    if (object.dpi != null)
                        if ($Number(object.dpi) !== 0)
                            message.dpi = object.dpi | 0;
                    if (object.refresh_hz != null)
                        if ($Number(object.refresh_hz) !== 0)
                            message.refresh_hz = object.refresh_hz | 0;
                    if (object.orientation !== 0 && (typeof object.orientation !== "string" || $root.android.player.daemon.Orientation[object.orientation] !== 0))
                        switch (object.orientation) {
                        case "ORIENTATION_UNSPECIFIED":
                        case 0:
                            message.orientation = 0;
                            break;
                        case "ORIENTATION_PORTRAIT":
                        case 1:
                            message.orientation = 1;
                            break;
                        case "ORIENTATION_LANDSCAPE":
                        case 2:
                            message.orientation = 2;
                            break;
                        case "ORIENTATION_REVERSE_PORTRAIT":
                        case 3:
                            message.orientation = 3;
                            break;
                        case "ORIENTATION_REVERSE_LANDSCAPE":
                        case 4:
                            message.orientation = 4;
                            break;
                        default:
                            if (typeof object.orientation === "number" && (object.orientation | 0) === object.orientation)
                                message.orientation = object.orientation;
                        }
                    if (object.match_proxy_locale != null)
                        if (object.match_proxy_locale)
                            message.match_proxy_locale = $Boolean(object.match_proxy_locale);
                    return message;
                };

                /**
                 * Creates a plain object from a MobileProfile message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {android.player.daemon.MobileProfile} message MobileProfile
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                MobileProfile.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.model_preset = "";
                        object.width = 0;
                        object.height = 0;
                        object.dpi = 0;
                        object.refresh_hz = 0;
                        object.orientation = options.enums === $String ? "ORIENTATION_UNSPECIFIED" : 0;
                        object.match_proxy_locale = false;
                    }
                    if (message.model_preset != null && $Object.hasOwnProperty.call(message, "model_preset"))
                        object.model_preset = message.model_preset;
                    if (message.width != null && $Object.hasOwnProperty.call(message, "width"))
                        object.width = message.width;
                    if (message.height != null && $Object.hasOwnProperty.call(message, "height"))
                        object.height = message.height;
                    if (message.dpi != null && $Object.hasOwnProperty.call(message, "dpi"))
                        object.dpi = message.dpi;
                    if (message.refresh_hz != null && $Object.hasOwnProperty.call(message, "refresh_hz"))
                        object.refresh_hz = message.refresh_hz;
                    if (message.orientation != null && $Object.hasOwnProperty.call(message, "orientation"))
                        object.orientation = options.enums === $String ? $root.android.player.daemon.Orientation[message.orientation] === $undefined ? message.orientation : $root.android.player.daemon.Orientation[message.orientation] : message.orientation;
                    if (message.match_proxy_locale != null && $Object.hasOwnProperty.call(message, "match_proxy_locale"))
                        object.match_proxy_locale = message.match_proxy_locale;
                    return object;
                };

                /**
                 * Converts this MobileProfile to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.MobileProfile
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                MobileProfile.prototype.toJSON = function() {
                    return MobileProfile.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for MobileProfile
                 * @function getTypeUrl
                 * @memberof android.player.daemon.MobileProfile
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                MobileProfile.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.MobileProfile";
                };

                return MobileProfile;
            })();

            daemon.Size = (function() {

                /**
                 * Properties of a Size.
                 * @typedef {Object} android.player.daemon.Size.$Properties
                 * @property {number|null} [width] Size width
                 * @property {number|null} [height] Size height
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a Size.
                 * @memberof android.player.daemon
                 * @interface ISize
                 * @augments android.player.daemon.Size.$Properties
                 * @deprecated Use android.player.daemon.Size.$Properties instead.
                 */

                /**
                 * Shape of a Size.
                 * @typedef {android.player.daemon.Size.$Properties} android.player.daemon.Size.$Shape
                 */

                /**
                 * Constructs a new Size.
                 * @memberof android.player.daemon
                 * @classdesc Represents a Size.
                 * @constructor
                 * @param {android.player.daemon.Size.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var Size = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * Size width.
                 * @member {number} width
                 * @memberof android.player.daemon.Size
                 * @instance
                 */
                Size.prototype.width = 0;

                /**
                 * Size height.
                 * @member {number} height
                 * @memberof android.player.daemon.Size
                 * @instance
                 */
                Size.prototype.height = 0;

                /**
                 * Creates a new Size instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {android.player.daemon.Size.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.Size} Size instance
                 * @type {{
                 *   (properties: android.player.daemon.Size.$Shape): android.player.daemon.Size & android.player.daemon.Size.$Shape;
                 *   (properties?: android.player.daemon.Size.$Properties): android.player.daemon.Size;
                 * }}
                 */
                Size.create = function(properties) {
                    return new Size(properties);
                };

                /**
                 * Encodes the specified Size message. Does not implicitly {@link android.player.daemon.Size.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {android.player.daemon.Size.$Properties} message Size message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                Size.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.width != null && $Object.hasOwnProperty.call(message, "width") && message.width !== 0)
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.width);
                    if (message.height != null && $Object.hasOwnProperty.call(message, "height") && message.height !== 0)
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.height);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified Size message, length delimited. Does not implicitly {@link android.player.daemon.Size.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {android.player.daemon.Size.$Properties} message Size message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                Size.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a Size message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.Size & android.player.daemon.Size.$Shape} Size
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Size.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.Size();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.width = value;
                                else
                                    delete message.width;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.height = value;
                                else
                                    delete message.height;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a Size message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.Size & android.player.daemon.Size.$Shape} Size
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Size.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a Size message.
                 * @function verify
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                Size.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.width != null && $Object.hasOwnProperty.call(message, "width"))
                        if (!$util.isInteger(message.width))
                            return "width: integer expected";
                    if (message.height != null && $Object.hasOwnProperty.call(message, "height"))
                        if (!$util.isInteger(message.height))
                            return "height: integer expected";
                    return null;
                };

                /**
                 * Creates a Size message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.Size} Size
                 */
                Size.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.Size)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.Size: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.Size();
                    if (object.width != null)
                        if ($Number(object.width) !== 0)
                            message.width = object.width | 0;
                    if (object.height != null)
                        if ($Number(object.height) !== 0)
                            message.height = object.height | 0;
                    return message;
                };

                /**
                 * Creates a plain object from a Size message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {android.player.daemon.Size} message Size
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                Size.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.width = 0;
                        object.height = 0;
                    }
                    if (message.width != null && $Object.hasOwnProperty.call(message, "width"))
                        object.width = message.width;
                    if (message.height != null && $Object.hasOwnProperty.call(message, "height"))
                        object.height = message.height;
                    return object;
                };

                /**
                 * Converts this Size to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.Size
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                Size.prototype.toJSON = function() {
                    return Size.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for Size
                 * @function getTypeUrl
                 * @memberof android.player.daemon.Size
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                Size.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.Size";
                };

                return Size;
            })();

            daemon.InstanceConfig = (function() {

                /**
                 * Properties of an InstanceConfig.
                 * @typedef {Object} android.player.daemon.InstanceConfig.$Properties
                 * @property {string|null} [instance_id] InstanceConfig instance_id
                 * @property {android.player.daemon.InstanceMode|null} [mode] InstanceConfig mode
                 * @property {string|null} [profile_id] InstanceConfig profile_id
                 * @property {android.player.daemon.Size.$Properties|null} [resolution] InstanceConfig resolution
                 * @property {number|null} [dpi] InstanceConfig dpi
                 * @property {number|null} [refresh_hz] InstanceConfig refresh_hz
                 * @property {android.player.daemon.CpuLimit.$Properties|null} [cpu] InstanceConfig cpu
                 * @property {android.player.daemon.RamLimit.$Properties|null} [ram] InstanceConfig ram
                 * @property {android.player.daemon.ProxyConfig.$Properties|null} [proxy] InstanceConfig proxy
                 * @property {boolean|null} [auto_freeze] InstanceConfig auto_freeze
                 * @property {number|null} [auto_freeze_ms] InstanceConfig auto_freeze_ms
                 * @property {android.player.daemon.MobileProfile.$Properties|null} [mobile] InstanceConfig mobile
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of an InstanceConfig.
                 * @memberof android.player.daemon
                 * @interface IInstanceConfig
                 * @augments android.player.daemon.InstanceConfig.$Properties
                 * @deprecated Use android.player.daemon.InstanceConfig.$Properties instead.
                 */

                /**
                 * Shape of an InstanceConfig.
                 * @typedef {android.player.daemon.InstanceConfig.$Properties} android.player.daemon.InstanceConfig.$Shape
                 */

                /**
                 * Constructs a new InstanceConfig.
                 * @memberof android.player.daemon
                 * @classdesc Represents an InstanceConfig.
                 * @constructor
                 * @param {android.player.daemon.InstanceConfig.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var InstanceConfig = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * InstanceConfig instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.instance_id = "";

                /**
                 * InstanceConfig mode.
                 * @member {android.player.daemon.InstanceMode} mode
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.mode = 0;

                /**
                 * InstanceConfig profile_id.
                 * @member {string} profile_id
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.profile_id = "";

                /**
                 * InstanceConfig resolution.
                 * @member {android.player.daemon.Size.$Properties|null|undefined} resolution
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.resolution = null;

                /**
                 * InstanceConfig dpi.
                 * @member {number} dpi
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.dpi = 0;

                /**
                 * InstanceConfig refresh_hz.
                 * @member {number} refresh_hz
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.refresh_hz = 0;

                /**
                 * InstanceConfig cpu.
                 * @member {android.player.daemon.CpuLimit.$Properties|null|undefined} cpu
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.cpu = null;

                /**
                 * InstanceConfig ram.
                 * @member {android.player.daemon.RamLimit.$Properties|null|undefined} ram
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.ram = null;

                /**
                 * InstanceConfig proxy.
                 * @member {android.player.daemon.ProxyConfig.$Properties|null|undefined} proxy
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.proxy = null;

                /**
                 * InstanceConfig auto_freeze.
                 * @member {boolean} auto_freeze
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.auto_freeze = false;

                /**
                 * InstanceConfig auto_freeze_ms.
                 * @member {number} auto_freeze_ms
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.auto_freeze_ms = 0;

                /**
                 * InstanceConfig mobile.
                 * @member {android.player.daemon.MobileProfile.$Properties|null|undefined} mobile
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 */
                InstanceConfig.prototype.mobile = null;

                /**
                 * Creates a new InstanceConfig instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {android.player.daemon.InstanceConfig.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.InstanceConfig} InstanceConfig instance
                 * @type {{
                 *   (properties: android.player.daemon.InstanceConfig.$Shape): android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape;
                 *   (properties?: android.player.daemon.InstanceConfig.$Properties): android.player.daemon.InstanceConfig;
                 * }}
                 */
                InstanceConfig.create = function(properties) {
                    return new InstanceConfig(properties);
                };

                /**
                 * Encodes the specified InstanceConfig message. Does not implicitly {@link android.player.daemon.InstanceConfig.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {android.player.daemon.InstanceConfig.$Properties} message InstanceConfig message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                InstanceConfig.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.mode != null && $Object.hasOwnProperty.call(message, "mode") && message.mode !== 0)
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.mode);
                    if (message.profile_id != null && $Object.hasOwnProperty.call(message, "profile_id") && message.profile_id !== "")
                        writer.uint32(/* id 3, wireType 2 =*/26).string(message.profile_id);
                    if (message.resolution != null && $Object.hasOwnProperty.call(message, "resolution"))
                        $root.android.player.daemon.Size.encode(message.resolution, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
                    if (message.dpi != null && $Object.hasOwnProperty.call(message, "dpi") && message.dpi !== 0)
                        writer.uint32(/* id 5, wireType 0 =*/40).int32(message.dpi);
                    if (message.refresh_hz != null && $Object.hasOwnProperty.call(message, "refresh_hz") && message.refresh_hz !== 0)
                        writer.uint32(/* id 6, wireType 0 =*/48).int32(message.refresh_hz);
                    if (message.cpu != null && $Object.hasOwnProperty.call(message, "cpu"))
                        $root.android.player.daemon.CpuLimit.encode(message.cpu, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
                    if (message.ram != null && $Object.hasOwnProperty.call(message, "ram"))
                        $root.android.player.daemon.RamLimit.encode(message.ram, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
                    if (message.proxy != null && $Object.hasOwnProperty.call(message, "proxy"))
                        $root.android.player.daemon.ProxyConfig.encode(message.proxy, writer.uint32(/* id 9, wireType 2 =*/74).fork(), _depth + 1).ldelim();
                    if (message.auto_freeze != null && $Object.hasOwnProperty.call(message, "auto_freeze") && message.auto_freeze !== false)
                        writer.uint32(/* id 10, wireType 0 =*/80).bool(message.auto_freeze);
                    if (message.auto_freeze_ms != null && $Object.hasOwnProperty.call(message, "auto_freeze_ms") && message.auto_freeze_ms !== 0)
                        writer.uint32(/* id 11, wireType 0 =*/88).int32(message.auto_freeze_ms);
                    if (message.mobile != null && $Object.hasOwnProperty.call(message, "mobile"))
                        $root.android.player.daemon.MobileProfile.encode(message.mobile, writer.uint32(/* id 12, wireType 2 =*/98).fork(), _depth + 1).ldelim();
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified InstanceConfig message, length delimited. Does not implicitly {@link android.player.daemon.InstanceConfig.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {android.player.daemon.InstanceConfig.$Properties} message InstanceConfig message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                InstanceConfig.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes an InstanceConfig message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape} InstanceConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                InstanceConfig.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.InstanceConfig();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.mode = value;
                                else
                                    delete message.mode;
                                continue;
                            }
                        case 3: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.profile_id = value;
                                else
                                    delete message.profile_id;
                                continue;
                            }
                        case 4: {
                                if (wireType !== 2)
                                    break;
                                message.resolution = $root.android.player.daemon.Size.decode(reader, reader.size(), $undefined, _depth + 1, message.resolution);
                                continue;
                            }
                        case 5: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.dpi = value;
                                else
                                    delete message.dpi;
                                continue;
                            }
                        case 6: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.refresh_hz = value;
                                else
                                    delete message.refresh_hz;
                                continue;
                            }
                        case 7: {
                                if (wireType !== 2)
                                    break;
                                message.cpu = $root.android.player.daemon.CpuLimit.decode(reader, reader.size(), $undefined, _depth + 1, message.cpu);
                                continue;
                            }
                        case 8: {
                                if (wireType !== 2)
                                    break;
                                message.ram = $root.android.player.daemon.RamLimit.decode(reader, reader.size(), $undefined, _depth + 1, message.ram);
                                continue;
                            }
                        case 9: {
                                if (wireType !== 2)
                                    break;
                                message.proxy = $root.android.player.daemon.ProxyConfig.decode(reader, reader.size(), $undefined, _depth + 1, message.proxy);
                                continue;
                            }
                        case 10: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.bool())
                                    message.auto_freeze = value;
                                else
                                    delete message.auto_freeze;
                                continue;
                            }
                        case 11: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.auto_freeze_ms = value;
                                else
                                    delete message.auto_freeze_ms;
                                continue;
                            }
                        case 12: {
                                if (wireType !== 2)
                                    break;
                                message.mobile = $root.android.player.daemon.MobileProfile.decode(reader, reader.size(), $undefined, _depth + 1, message.mobile);
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes an InstanceConfig message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape} InstanceConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                InstanceConfig.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies an InstanceConfig message.
                 * @function verify
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                InstanceConfig.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    if (message.mode != null && $Object.hasOwnProperty.call(message, "mode"))
                        if (typeof message.mode !== "number" || (message.mode | 0) !== message.mode)
                            return "mode: enum value expected";
                    if (message.profile_id != null && $Object.hasOwnProperty.call(message, "profile_id"))
                        if (!$util.isString(message.profile_id))
                            return "profile_id: string expected";
                    if (message.resolution != null && $Object.hasOwnProperty.call(message, "resolution")) {
                        var error = $root.android.player.daemon.Size.verify(message.resolution, _depth + 1);
                        if (error)
                            return "resolution." + error;
                    }
                    if (message.dpi != null && $Object.hasOwnProperty.call(message, "dpi"))
                        if (!$util.isInteger(message.dpi))
                            return "dpi: integer expected";
                    if (message.refresh_hz != null && $Object.hasOwnProperty.call(message, "refresh_hz"))
                        if (!$util.isInteger(message.refresh_hz))
                            return "refresh_hz: integer expected";
                    if (message.cpu != null && $Object.hasOwnProperty.call(message, "cpu")) {
                        var error = $root.android.player.daemon.CpuLimit.verify(message.cpu, _depth + 1);
                        if (error)
                            return "cpu." + error;
                    }
                    if (message.ram != null && $Object.hasOwnProperty.call(message, "ram")) {
                        var error = $root.android.player.daemon.RamLimit.verify(message.ram, _depth + 1);
                        if (error)
                            return "ram." + error;
                    }
                    if (message.proxy != null && $Object.hasOwnProperty.call(message, "proxy")) {
                        var error = $root.android.player.daemon.ProxyConfig.verify(message.proxy, _depth + 1);
                        if (error)
                            return "proxy." + error;
                    }
                    if (message.auto_freeze != null && $Object.hasOwnProperty.call(message, "auto_freeze"))
                        if (typeof message.auto_freeze !== "boolean")
                            return "auto_freeze: boolean expected";
                    if (message.auto_freeze_ms != null && $Object.hasOwnProperty.call(message, "auto_freeze_ms"))
                        if (!$util.isInteger(message.auto_freeze_ms))
                            return "auto_freeze_ms: integer expected";
                    if (message.mobile != null && $Object.hasOwnProperty.call(message, "mobile")) {
                        var error = $root.android.player.daemon.MobileProfile.verify(message.mobile, _depth + 1);
                        if (error)
                            return "mobile." + error;
                    }
                    return null;
                };

                /**
                 * Creates an InstanceConfig message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.InstanceConfig} InstanceConfig
                 */
                InstanceConfig.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.InstanceConfig)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.InstanceConfig: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.InstanceConfig();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    if (object.mode !== 0 && (typeof object.mode !== "string" || $root.android.player.daemon.InstanceMode[object.mode] !== 0))
                        switch (object.mode) {
                        case "INSTANCE_MODE_UNSPECIFIED":
                        case 0:
                            message.mode = 0;
                            break;
                        case "INSTANCE_MODE_PHONE":
                        case 1:
                            message.mode = 1;
                            break;
                        case "INSTANCE_MODE_TABLET":
                        case 2:
                            message.mode = 2;
                            break;
                        case "INSTANCE_MODE_WINDOWED":
                        case 3:
                            message.mode = 3;
                            break;
                        case "INSTANCE_MODE_FULLSCREEN":
                        case 4:
                            message.mode = 4;
                            break;
                        case "INSTANCE_MODE_HEADLESS":
                        case 5:
                            message.mode = 5;
                            break;
                        default:
                            if (typeof object.mode === "number" && (object.mode | 0) === object.mode)
                                message.mode = object.mode;
                        }
                    if (object.profile_id != null)
                        if (typeof object.profile_id !== "string" || object.profile_id.length)
                            message.profile_id = $String(object.profile_id);
                    if (object.resolution != null) {
                        if (!$util.isObject(object.resolution))
                            throw $TypeError(".android.player.daemon.InstanceConfig.resolution: object expected");
                        message.resolution = $root.android.player.daemon.Size.fromObject(object.resolution, _depth + 1);
                    }
                    if (object.dpi != null)
                        if ($Number(object.dpi) !== 0)
                            message.dpi = object.dpi | 0;
                    if (object.refresh_hz != null)
                        if ($Number(object.refresh_hz) !== 0)
                            message.refresh_hz = object.refresh_hz | 0;
                    if (object.cpu != null) {
                        if (!$util.isObject(object.cpu))
                            throw $TypeError(".android.player.daemon.InstanceConfig.cpu: object expected");
                        message.cpu = $root.android.player.daemon.CpuLimit.fromObject(object.cpu, _depth + 1);
                    }
                    if (object.ram != null) {
                        if (!$util.isObject(object.ram))
                            throw $TypeError(".android.player.daemon.InstanceConfig.ram: object expected");
                        message.ram = $root.android.player.daemon.RamLimit.fromObject(object.ram, _depth + 1);
                    }
                    if (object.proxy != null) {
                        if (!$util.isObject(object.proxy))
                            throw $TypeError(".android.player.daemon.InstanceConfig.proxy: object expected");
                        message.proxy = $root.android.player.daemon.ProxyConfig.fromObject(object.proxy, _depth + 1);
                    }
                    if (object.auto_freeze != null)
                        if (object.auto_freeze)
                            message.auto_freeze = $Boolean(object.auto_freeze);
                    if (object.auto_freeze_ms != null)
                        if ($Number(object.auto_freeze_ms) !== 0)
                            message.auto_freeze_ms = object.auto_freeze_ms | 0;
                    if (object.mobile != null) {
                        if (!$util.isObject(object.mobile))
                            throw $TypeError(".android.player.daemon.InstanceConfig.mobile: object expected");
                        message.mobile = $root.android.player.daemon.MobileProfile.fromObject(object.mobile, _depth + 1);
                    }
                    return message;
                };

                /**
                 * Creates a plain object from an InstanceConfig message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {android.player.daemon.InstanceConfig} message InstanceConfig
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                InstanceConfig.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.instance_id = "";
                        object.mode = options.enums === $String ? "INSTANCE_MODE_UNSPECIFIED" : 0;
                        object.profile_id = "";
                        object.resolution = null;
                        object.dpi = 0;
                        object.refresh_hz = 0;
                        object.cpu = null;
                        object.ram = null;
                        object.proxy = null;
                        object.auto_freeze = false;
                        object.auto_freeze_ms = 0;
                        object.mobile = null;
                    }
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    if (message.mode != null && $Object.hasOwnProperty.call(message, "mode"))
                        object.mode = options.enums === $String ? $root.android.player.daemon.InstanceMode[message.mode] === $undefined ? message.mode : $root.android.player.daemon.InstanceMode[message.mode] : message.mode;
                    if (message.profile_id != null && $Object.hasOwnProperty.call(message, "profile_id"))
                        object.profile_id = message.profile_id;
                    if (message.resolution != null && $Object.hasOwnProperty.call(message, "resolution"))
                        object.resolution = $root.android.player.daemon.Size.toObject(message.resolution, options, _depth + 1);
                    if (message.dpi != null && $Object.hasOwnProperty.call(message, "dpi"))
                        object.dpi = message.dpi;
                    if (message.refresh_hz != null && $Object.hasOwnProperty.call(message, "refresh_hz"))
                        object.refresh_hz = message.refresh_hz;
                    if (message.cpu != null && $Object.hasOwnProperty.call(message, "cpu"))
                        object.cpu = $root.android.player.daemon.CpuLimit.toObject(message.cpu, options, _depth + 1);
                    if (message.ram != null && $Object.hasOwnProperty.call(message, "ram"))
                        object.ram = $root.android.player.daemon.RamLimit.toObject(message.ram, options, _depth + 1);
                    if (message.proxy != null && $Object.hasOwnProperty.call(message, "proxy"))
                        object.proxy = $root.android.player.daemon.ProxyConfig.toObject(message.proxy, options, _depth + 1);
                    if (message.auto_freeze != null && $Object.hasOwnProperty.call(message, "auto_freeze"))
                        object.auto_freeze = message.auto_freeze;
                    if (message.auto_freeze_ms != null && $Object.hasOwnProperty.call(message, "auto_freeze_ms"))
                        object.auto_freeze_ms = message.auto_freeze_ms;
                    if (message.mobile != null && $Object.hasOwnProperty.call(message, "mobile"))
                        object.mobile = $root.android.player.daemon.MobileProfile.toObject(message.mobile, options, _depth + 1);
                    return object;
                };

                /**
                 * Converts this InstanceConfig to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.InstanceConfig
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                InstanceConfig.prototype.toJSON = function() {
                    return InstanceConfig.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for InstanceConfig
                 * @function getTypeUrl
                 * @memberof android.player.daemon.InstanceConfig
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                InstanceConfig.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.InstanceConfig";
                };

                return InstanceConfig;
            })();

            daemon.CreateInstanceRequest = (function() {

                /**
                 * Properties of a CreateInstanceRequest.
                 * @typedef {Object} android.player.daemon.CreateInstanceRequest.$Properties
                 * @property {android.player.daemon.InstanceConfig.$Properties|null} [config] CreateInstanceRequest config
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a CreateInstanceRequest.
                 * @memberof android.player.daemon
                 * @interface ICreateInstanceRequest
                 * @augments android.player.daemon.CreateInstanceRequest.$Properties
                 * @deprecated Use android.player.daemon.CreateInstanceRequest.$Properties instead.
                 */

                /**
                 * Shape of a CreateInstanceRequest.
                 * @typedef {android.player.daemon.CreateInstanceRequest.$Properties} android.player.daemon.CreateInstanceRequest.$Shape
                 */

                /**
                 * Constructs a new CreateInstanceRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a CreateInstanceRequest.
                 * @constructor
                 * @param {android.player.daemon.CreateInstanceRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var CreateInstanceRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * CreateInstanceRequest config.
                 * @member {android.player.daemon.InstanceConfig.$Properties|null|undefined} config
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @instance
                 */
                CreateInstanceRequest.prototype.config = null;

                /**
                 * Creates a new CreateInstanceRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {android.player.daemon.CreateInstanceRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.CreateInstanceRequest} CreateInstanceRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.CreateInstanceRequest.$Shape): android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape;
                 *   (properties?: android.player.daemon.CreateInstanceRequest.$Properties): android.player.daemon.CreateInstanceRequest;
                 * }}
                 */
                CreateInstanceRequest.create = function(properties) {
                    return new CreateInstanceRequest(properties);
                };

                /**
                 * Encodes the specified CreateInstanceRequest message. Does not implicitly {@link android.player.daemon.CreateInstanceRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {android.player.daemon.CreateInstanceRequest.$Properties} message CreateInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CreateInstanceRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.config != null && $Object.hasOwnProperty.call(message, "config"))
                        $root.android.player.daemon.InstanceConfig.encode(message.config, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified CreateInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.CreateInstanceRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {android.player.daemon.CreateInstanceRequest.$Properties} message CreateInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CreateInstanceRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a CreateInstanceRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape} CreateInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CreateInstanceRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.CreateInstanceRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                message.config = $root.android.player.daemon.InstanceConfig.decode(reader, reader.size(), $undefined, _depth + 1, message.config);
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a CreateInstanceRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape} CreateInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CreateInstanceRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a CreateInstanceRequest message.
                 * @function verify
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                CreateInstanceRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.config != null && $Object.hasOwnProperty.call(message, "config")) {
                        var error = $root.android.player.daemon.InstanceConfig.verify(message.config, _depth + 1);
                        if (error)
                            return "config." + error;
                    }
                    return null;
                };

                /**
                 * Creates a CreateInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.CreateInstanceRequest} CreateInstanceRequest
                 */
                CreateInstanceRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.CreateInstanceRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.CreateInstanceRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.CreateInstanceRequest();
                    if (object.config != null) {
                        if (!$util.isObject(object.config))
                            throw $TypeError(".android.player.daemon.CreateInstanceRequest.config: object expected");
                        message.config = $root.android.player.daemon.InstanceConfig.fromObject(object.config, _depth + 1);
                    }
                    return message;
                };

                /**
                 * Creates a plain object from a CreateInstanceRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {android.player.daemon.CreateInstanceRequest} message CreateInstanceRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                CreateInstanceRequest.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.config = null;
                    if (message.config != null && $Object.hasOwnProperty.call(message, "config"))
                        object.config = $root.android.player.daemon.InstanceConfig.toObject(message.config, options, _depth + 1);
                    return object;
                };

                /**
                 * Converts this CreateInstanceRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                CreateInstanceRequest.prototype.toJSON = function() {
                    return CreateInstanceRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for CreateInstanceRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.CreateInstanceRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                CreateInstanceRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.CreateInstanceRequest";
                };

                return CreateInstanceRequest;
            })();

            daemon.CreateInstanceResponse = (function() {

                /**
                 * Properties of a CreateInstanceResponse.
                 * @typedef {Object} android.player.daemon.CreateInstanceResponse.$Properties
                 * @property {string|null} [instance_id] CreateInstanceResponse instance_id
                 * @property {android.player.daemon.InstanceState|null} [state] CreateInstanceResponse state
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a CreateInstanceResponse.
                 * @memberof android.player.daemon
                 * @interface ICreateInstanceResponse
                 * @augments android.player.daemon.CreateInstanceResponse.$Properties
                 * @deprecated Use android.player.daemon.CreateInstanceResponse.$Properties instead.
                 */

                /**
                 * Shape of a CreateInstanceResponse.
                 * @typedef {android.player.daemon.CreateInstanceResponse.$Properties} android.player.daemon.CreateInstanceResponse.$Shape
                 */

                /**
                 * Constructs a new CreateInstanceResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a CreateInstanceResponse.
                 * @constructor
                 * @param {android.player.daemon.CreateInstanceResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var CreateInstanceResponse = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * CreateInstanceResponse instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @instance
                 */
                CreateInstanceResponse.prototype.instance_id = "";

                /**
                 * CreateInstanceResponse state.
                 * @member {android.player.daemon.InstanceState} state
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @instance
                 */
                CreateInstanceResponse.prototype.state = 0;

                /**
                 * Creates a new CreateInstanceResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {android.player.daemon.CreateInstanceResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.CreateInstanceResponse} CreateInstanceResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.CreateInstanceResponse.$Shape): android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape;
                 *   (properties?: android.player.daemon.CreateInstanceResponse.$Properties): android.player.daemon.CreateInstanceResponse;
                 * }}
                 */
                CreateInstanceResponse.create = function(properties) {
                    return new CreateInstanceResponse(properties);
                };

                /**
                 * Encodes the specified CreateInstanceResponse message. Does not implicitly {@link android.player.daemon.CreateInstanceResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {android.player.daemon.CreateInstanceResponse.$Properties} message CreateInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CreateInstanceResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state") && message.state !== 0)
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.state);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified CreateInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.CreateInstanceResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {android.player.daemon.CreateInstanceResponse.$Properties} message CreateInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                CreateInstanceResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a CreateInstanceResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape} CreateInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CreateInstanceResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.CreateInstanceResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.state = value;
                                else
                                    delete message.state;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a CreateInstanceResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape} CreateInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                CreateInstanceResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a CreateInstanceResponse message.
                 * @function verify
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                CreateInstanceResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        if (typeof message.state !== "number" || (message.state | 0) !== message.state)
                            return "state: enum value expected";
                    return null;
                };

                /**
                 * Creates a CreateInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.CreateInstanceResponse} CreateInstanceResponse
                 */
                CreateInstanceResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.CreateInstanceResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.CreateInstanceResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.CreateInstanceResponse();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    if (object.state !== 0 && (typeof object.state !== "string" || $root.android.player.daemon.InstanceState[object.state] !== 0))
                        switch (object.state) {
                        case "INSTANCE_STATE_UNKNOWN":
                        case 0:
                            message.state = 0;
                            break;
                        case "INSTANCE_STATE_CREATED":
                        case 1:
                            message.state = 1;
                            break;
                        case "INSTANCE_STATE_RUNNING":
                        case 2:
                            message.state = 2;
                            break;
                        case "INSTANCE_STATE_FROZEN":
                        case 3:
                            message.state = 3;
                            break;
                        case "INSTANCE_STATE_DESTROYED":
                        case 4:
                            message.state = 4;
                            break;
                        case "INSTANCE_STATE_ERROR":
                        case 5:
                            message.state = 5;
                            break;
                        default:
                            if (typeof object.state === "number" && (object.state | 0) === object.state)
                                message.state = object.state;
                        }
                    return message;
                };

                /**
                 * Creates a plain object from a CreateInstanceResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {android.player.daemon.CreateInstanceResponse} message CreateInstanceResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                CreateInstanceResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.instance_id = "";
                        object.state = options.enums === $String ? "INSTANCE_STATE_UNKNOWN" : 0;
                    }
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        object.state = options.enums === $String ? $root.android.player.daemon.InstanceState[message.state] === $undefined ? message.state : $root.android.player.daemon.InstanceState[message.state] : message.state;
                    return object;
                };

                /**
                 * Converts this CreateInstanceResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                CreateInstanceResponse.prototype.toJSON = function() {
                    return CreateInstanceResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for CreateInstanceResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.CreateInstanceResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                CreateInstanceResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.CreateInstanceResponse";
                };

                return CreateInstanceResponse;
            })();

            daemon.StartInstanceRequest = (function() {

                /**
                 * Properties of a StartInstanceRequest.
                 * @typedef {Object} android.player.daemon.StartInstanceRequest.$Properties
                 * @property {string|null} [instance_id] StartInstanceRequest instance_id
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a StartInstanceRequest.
                 * @memberof android.player.daemon
                 * @interface IStartInstanceRequest
                 * @augments android.player.daemon.StartInstanceRequest.$Properties
                 * @deprecated Use android.player.daemon.StartInstanceRequest.$Properties instead.
                 */

                /**
                 * Shape of a StartInstanceRequest.
                 * @typedef {android.player.daemon.StartInstanceRequest.$Properties} android.player.daemon.StartInstanceRequest.$Shape
                 */

                /**
                 * Constructs a new StartInstanceRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a StartInstanceRequest.
                 * @constructor
                 * @param {android.player.daemon.StartInstanceRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var StartInstanceRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * StartInstanceRequest instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @instance
                 */
                StartInstanceRequest.prototype.instance_id = "";

                /**
                 * Creates a new StartInstanceRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {android.player.daemon.StartInstanceRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.StartInstanceRequest} StartInstanceRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.StartInstanceRequest.$Shape): android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape;
                 *   (properties?: android.player.daemon.StartInstanceRequest.$Properties): android.player.daemon.StartInstanceRequest;
                 * }}
                 */
                StartInstanceRequest.create = function(properties) {
                    return new StartInstanceRequest(properties);
                };

                /**
                 * Encodes the specified StartInstanceRequest message. Does not implicitly {@link android.player.daemon.StartInstanceRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {android.player.daemon.StartInstanceRequest.$Properties} message StartInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                StartInstanceRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified StartInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.StartInstanceRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {android.player.daemon.StartInstanceRequest.$Properties} message StartInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                StartInstanceRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a StartInstanceRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape} StartInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                StartInstanceRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.StartInstanceRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a StartInstanceRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape} StartInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                StartInstanceRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a StartInstanceRequest message.
                 * @function verify
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                StartInstanceRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    return null;
                };

                /**
                 * Creates a StartInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.StartInstanceRequest} StartInstanceRequest
                 */
                StartInstanceRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.StartInstanceRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.StartInstanceRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.StartInstanceRequest();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    return message;
                };

                /**
                 * Creates a plain object from a StartInstanceRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {android.player.daemon.StartInstanceRequest} message StartInstanceRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                StartInstanceRequest.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.instance_id = "";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    return object;
                };

                /**
                 * Converts this StartInstanceRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                StartInstanceRequest.prototype.toJSON = function() {
                    return StartInstanceRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for StartInstanceRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.StartInstanceRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                StartInstanceRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.StartInstanceRequest";
                };

                return StartInstanceRequest;
            })();

            daemon.StartInstanceResponse = (function() {

                /**
                 * Properties of a StartInstanceResponse.
                 * @typedef {Object} android.player.daemon.StartInstanceResponse.$Properties
                 * @property {android.player.daemon.InstanceState|null} [state] StartInstanceResponse state
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a StartInstanceResponse.
                 * @memberof android.player.daemon
                 * @interface IStartInstanceResponse
                 * @augments android.player.daemon.StartInstanceResponse.$Properties
                 * @deprecated Use android.player.daemon.StartInstanceResponse.$Properties instead.
                 */

                /**
                 * Shape of a StartInstanceResponse.
                 * @typedef {android.player.daemon.StartInstanceResponse.$Properties} android.player.daemon.StartInstanceResponse.$Shape
                 */

                /**
                 * Constructs a new StartInstanceResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a StartInstanceResponse.
                 * @constructor
                 * @param {android.player.daemon.StartInstanceResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var StartInstanceResponse = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * StartInstanceResponse state.
                 * @member {android.player.daemon.InstanceState} state
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @instance
                 */
                StartInstanceResponse.prototype.state = 0;

                /**
                 * Creates a new StartInstanceResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {android.player.daemon.StartInstanceResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.StartInstanceResponse} StartInstanceResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.StartInstanceResponse.$Shape): android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape;
                 *   (properties?: android.player.daemon.StartInstanceResponse.$Properties): android.player.daemon.StartInstanceResponse;
                 * }}
                 */
                StartInstanceResponse.create = function(properties) {
                    return new StartInstanceResponse(properties);
                };

                /**
                 * Encodes the specified StartInstanceResponse message. Does not implicitly {@link android.player.daemon.StartInstanceResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {android.player.daemon.StartInstanceResponse.$Properties} message StartInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                StartInstanceResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state") && message.state !== 0)
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.state);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified StartInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.StartInstanceResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {android.player.daemon.StartInstanceResponse.$Properties} message StartInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                StartInstanceResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a StartInstanceResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape} StartInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                StartInstanceResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.StartInstanceResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.state = value;
                                else
                                    delete message.state;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a StartInstanceResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape} StartInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                StartInstanceResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a StartInstanceResponse message.
                 * @function verify
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                StartInstanceResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        if (typeof message.state !== "number" || (message.state | 0) !== message.state)
                            return "state: enum value expected";
                    return null;
                };

                /**
                 * Creates a StartInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.StartInstanceResponse} StartInstanceResponse
                 */
                StartInstanceResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.StartInstanceResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.StartInstanceResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.StartInstanceResponse();
                    if (object.state !== 0 && (typeof object.state !== "string" || $root.android.player.daemon.InstanceState[object.state] !== 0))
                        switch (object.state) {
                        case "INSTANCE_STATE_UNKNOWN":
                        case 0:
                            message.state = 0;
                            break;
                        case "INSTANCE_STATE_CREATED":
                        case 1:
                            message.state = 1;
                            break;
                        case "INSTANCE_STATE_RUNNING":
                        case 2:
                            message.state = 2;
                            break;
                        case "INSTANCE_STATE_FROZEN":
                        case 3:
                            message.state = 3;
                            break;
                        case "INSTANCE_STATE_DESTROYED":
                        case 4:
                            message.state = 4;
                            break;
                        case "INSTANCE_STATE_ERROR":
                        case 5:
                            message.state = 5;
                            break;
                        default:
                            if (typeof object.state === "number" && (object.state | 0) === object.state)
                                message.state = object.state;
                        }
                    return message;
                };

                /**
                 * Creates a plain object from a StartInstanceResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {android.player.daemon.StartInstanceResponse} message StartInstanceResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                StartInstanceResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.state = options.enums === $String ? "INSTANCE_STATE_UNKNOWN" : 0;
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        object.state = options.enums === $String ? $root.android.player.daemon.InstanceState[message.state] === $undefined ? message.state : $root.android.player.daemon.InstanceState[message.state] : message.state;
                    return object;
                };

                /**
                 * Converts this StartInstanceResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                StartInstanceResponse.prototype.toJSON = function() {
                    return StartInstanceResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for StartInstanceResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.StartInstanceResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                StartInstanceResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.StartInstanceResponse";
                };

                return StartInstanceResponse;
            })();

            daemon.FreezeInstanceRequest = (function() {

                /**
                 * Properties of a FreezeInstanceRequest.
                 * @typedef {Object} android.player.daemon.FreezeInstanceRequest.$Properties
                 * @property {string|null} [instance_id] FreezeInstanceRequest instance_id
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a FreezeInstanceRequest.
                 * @memberof android.player.daemon
                 * @interface IFreezeInstanceRequest
                 * @augments android.player.daemon.FreezeInstanceRequest.$Properties
                 * @deprecated Use android.player.daemon.FreezeInstanceRequest.$Properties instead.
                 */

                /**
                 * Shape of a FreezeInstanceRequest.
                 * @typedef {android.player.daemon.FreezeInstanceRequest.$Properties} android.player.daemon.FreezeInstanceRequest.$Shape
                 */

                /**
                 * Constructs a new FreezeInstanceRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a FreezeInstanceRequest.
                 * @constructor
                 * @param {android.player.daemon.FreezeInstanceRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var FreezeInstanceRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * FreezeInstanceRequest instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @instance
                 */
                FreezeInstanceRequest.prototype.instance_id = "";

                /**
                 * Creates a new FreezeInstanceRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {android.player.daemon.FreezeInstanceRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.FreezeInstanceRequest} FreezeInstanceRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.FreezeInstanceRequest.$Shape): android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape;
                 *   (properties?: android.player.daemon.FreezeInstanceRequest.$Properties): android.player.daemon.FreezeInstanceRequest;
                 * }}
                 */
                FreezeInstanceRequest.create = function(properties) {
                    return new FreezeInstanceRequest(properties);
                };

                /**
                 * Encodes the specified FreezeInstanceRequest message. Does not implicitly {@link android.player.daemon.FreezeInstanceRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {android.player.daemon.FreezeInstanceRequest.$Properties} message FreezeInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FreezeInstanceRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified FreezeInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.FreezeInstanceRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {android.player.daemon.FreezeInstanceRequest.$Properties} message FreezeInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FreezeInstanceRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a FreezeInstanceRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape} FreezeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FreezeInstanceRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.FreezeInstanceRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a FreezeInstanceRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape} FreezeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FreezeInstanceRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a FreezeInstanceRequest message.
                 * @function verify
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                FreezeInstanceRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    return null;
                };

                /**
                 * Creates a FreezeInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.FreezeInstanceRequest} FreezeInstanceRequest
                 */
                FreezeInstanceRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.FreezeInstanceRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.FreezeInstanceRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.FreezeInstanceRequest();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    return message;
                };

                /**
                 * Creates a plain object from a FreezeInstanceRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {android.player.daemon.FreezeInstanceRequest} message FreezeInstanceRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                FreezeInstanceRequest.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.instance_id = "";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    return object;
                };

                /**
                 * Converts this FreezeInstanceRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                FreezeInstanceRequest.prototype.toJSON = function() {
                    return FreezeInstanceRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for FreezeInstanceRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.FreezeInstanceRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                FreezeInstanceRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.FreezeInstanceRequest";
                };

                return FreezeInstanceRequest;
            })();

            daemon.FreezeInstanceResponse = (function() {

                /**
                 * Properties of a FreezeInstanceResponse.
                 * @typedef {Object} android.player.daemon.FreezeInstanceResponse.$Properties
                 * @property {android.player.daemon.InstanceState|null} [state] FreezeInstanceResponse state
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a FreezeInstanceResponse.
                 * @memberof android.player.daemon
                 * @interface IFreezeInstanceResponse
                 * @augments android.player.daemon.FreezeInstanceResponse.$Properties
                 * @deprecated Use android.player.daemon.FreezeInstanceResponse.$Properties instead.
                 */

                /**
                 * Shape of a FreezeInstanceResponse.
                 * @typedef {android.player.daemon.FreezeInstanceResponse.$Properties} android.player.daemon.FreezeInstanceResponse.$Shape
                 */

                /**
                 * Constructs a new FreezeInstanceResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a FreezeInstanceResponse.
                 * @constructor
                 * @param {android.player.daemon.FreezeInstanceResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var FreezeInstanceResponse = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * FreezeInstanceResponse state.
                 * @member {android.player.daemon.InstanceState} state
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @instance
                 */
                FreezeInstanceResponse.prototype.state = 0;

                /**
                 * Creates a new FreezeInstanceResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {android.player.daemon.FreezeInstanceResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.FreezeInstanceResponse} FreezeInstanceResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.FreezeInstanceResponse.$Shape): android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape;
                 *   (properties?: android.player.daemon.FreezeInstanceResponse.$Properties): android.player.daemon.FreezeInstanceResponse;
                 * }}
                 */
                FreezeInstanceResponse.create = function(properties) {
                    return new FreezeInstanceResponse(properties);
                };

                /**
                 * Encodes the specified FreezeInstanceResponse message. Does not implicitly {@link android.player.daemon.FreezeInstanceResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {android.player.daemon.FreezeInstanceResponse.$Properties} message FreezeInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FreezeInstanceResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state") && message.state !== 0)
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.state);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified FreezeInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.FreezeInstanceResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {android.player.daemon.FreezeInstanceResponse.$Properties} message FreezeInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FreezeInstanceResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a FreezeInstanceResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape} FreezeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FreezeInstanceResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.FreezeInstanceResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.state = value;
                                else
                                    delete message.state;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a FreezeInstanceResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape} FreezeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FreezeInstanceResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a FreezeInstanceResponse message.
                 * @function verify
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                FreezeInstanceResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        if (typeof message.state !== "number" || (message.state | 0) !== message.state)
                            return "state: enum value expected";
                    return null;
                };

                /**
                 * Creates a FreezeInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.FreezeInstanceResponse} FreezeInstanceResponse
                 */
                FreezeInstanceResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.FreezeInstanceResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.FreezeInstanceResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.FreezeInstanceResponse();
                    if (object.state !== 0 && (typeof object.state !== "string" || $root.android.player.daemon.InstanceState[object.state] !== 0))
                        switch (object.state) {
                        case "INSTANCE_STATE_UNKNOWN":
                        case 0:
                            message.state = 0;
                            break;
                        case "INSTANCE_STATE_CREATED":
                        case 1:
                            message.state = 1;
                            break;
                        case "INSTANCE_STATE_RUNNING":
                        case 2:
                            message.state = 2;
                            break;
                        case "INSTANCE_STATE_FROZEN":
                        case 3:
                            message.state = 3;
                            break;
                        case "INSTANCE_STATE_DESTROYED":
                        case 4:
                            message.state = 4;
                            break;
                        case "INSTANCE_STATE_ERROR":
                        case 5:
                            message.state = 5;
                            break;
                        default:
                            if (typeof object.state === "number" && (object.state | 0) === object.state)
                                message.state = object.state;
                        }
                    return message;
                };

                /**
                 * Creates a plain object from a FreezeInstanceResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {android.player.daemon.FreezeInstanceResponse} message FreezeInstanceResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                FreezeInstanceResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.state = options.enums === $String ? "INSTANCE_STATE_UNKNOWN" : 0;
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        object.state = options.enums === $String ? $root.android.player.daemon.InstanceState[message.state] === $undefined ? message.state : $root.android.player.daemon.InstanceState[message.state] : message.state;
                    return object;
                };

                /**
                 * Converts this FreezeInstanceResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                FreezeInstanceResponse.prototype.toJSON = function() {
                    return FreezeInstanceResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for FreezeInstanceResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.FreezeInstanceResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                FreezeInstanceResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.FreezeInstanceResponse";
                };

                return FreezeInstanceResponse;
            })();

            daemon.ResumeInstanceRequest = (function() {

                /**
                 * Properties of a ResumeInstanceRequest.
                 * @typedef {Object} android.player.daemon.ResumeInstanceRequest.$Properties
                 * @property {string|null} [instance_id] ResumeInstanceRequest instance_id
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a ResumeInstanceRequest.
                 * @memberof android.player.daemon
                 * @interface IResumeInstanceRequest
                 * @augments android.player.daemon.ResumeInstanceRequest.$Properties
                 * @deprecated Use android.player.daemon.ResumeInstanceRequest.$Properties instead.
                 */

                /**
                 * Shape of a ResumeInstanceRequest.
                 * @typedef {android.player.daemon.ResumeInstanceRequest.$Properties} android.player.daemon.ResumeInstanceRequest.$Shape
                 */

                /**
                 * Constructs a new ResumeInstanceRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a ResumeInstanceRequest.
                 * @constructor
                 * @param {android.player.daemon.ResumeInstanceRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var ResumeInstanceRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * ResumeInstanceRequest instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @instance
                 */
                ResumeInstanceRequest.prototype.instance_id = "";

                /**
                 * Creates a new ResumeInstanceRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {android.player.daemon.ResumeInstanceRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.ResumeInstanceRequest} ResumeInstanceRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.ResumeInstanceRequest.$Shape): android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape;
                 *   (properties?: android.player.daemon.ResumeInstanceRequest.$Properties): android.player.daemon.ResumeInstanceRequest;
                 * }}
                 */
                ResumeInstanceRequest.create = function(properties) {
                    return new ResumeInstanceRequest(properties);
                };

                /**
                 * Encodes the specified ResumeInstanceRequest message. Does not implicitly {@link android.player.daemon.ResumeInstanceRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {android.player.daemon.ResumeInstanceRequest.$Properties} message ResumeInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ResumeInstanceRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified ResumeInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.ResumeInstanceRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {android.player.daemon.ResumeInstanceRequest.$Properties} message ResumeInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ResumeInstanceRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a ResumeInstanceRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape} ResumeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ResumeInstanceRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.ResumeInstanceRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a ResumeInstanceRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape} ResumeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ResumeInstanceRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a ResumeInstanceRequest message.
                 * @function verify
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ResumeInstanceRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    return null;
                };

                /**
                 * Creates a ResumeInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.ResumeInstanceRequest} ResumeInstanceRequest
                 */
                ResumeInstanceRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.ResumeInstanceRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.ResumeInstanceRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.ResumeInstanceRequest();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    return message;
                };

                /**
                 * Creates a plain object from a ResumeInstanceRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {android.player.daemon.ResumeInstanceRequest} message ResumeInstanceRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ResumeInstanceRequest.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.instance_id = "";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    return object;
                };

                /**
                 * Converts this ResumeInstanceRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ResumeInstanceRequest.prototype.toJSON = function() {
                    return ResumeInstanceRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for ResumeInstanceRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.ResumeInstanceRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                ResumeInstanceRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.ResumeInstanceRequest";
                };

                return ResumeInstanceRequest;
            })();

            daemon.ResumeInstanceResponse = (function() {

                /**
                 * Properties of a ResumeInstanceResponse.
                 * @typedef {Object} android.player.daemon.ResumeInstanceResponse.$Properties
                 * @property {android.player.daemon.InstanceState|null} [state] ResumeInstanceResponse state
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a ResumeInstanceResponse.
                 * @memberof android.player.daemon
                 * @interface IResumeInstanceResponse
                 * @augments android.player.daemon.ResumeInstanceResponse.$Properties
                 * @deprecated Use android.player.daemon.ResumeInstanceResponse.$Properties instead.
                 */

                /**
                 * Shape of a ResumeInstanceResponse.
                 * @typedef {android.player.daemon.ResumeInstanceResponse.$Properties} android.player.daemon.ResumeInstanceResponse.$Shape
                 */

                /**
                 * Constructs a new ResumeInstanceResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a ResumeInstanceResponse.
                 * @constructor
                 * @param {android.player.daemon.ResumeInstanceResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var ResumeInstanceResponse = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * ResumeInstanceResponse state.
                 * @member {android.player.daemon.InstanceState} state
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @instance
                 */
                ResumeInstanceResponse.prototype.state = 0;

                /**
                 * Creates a new ResumeInstanceResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {android.player.daemon.ResumeInstanceResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.ResumeInstanceResponse} ResumeInstanceResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.ResumeInstanceResponse.$Shape): android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape;
                 *   (properties?: android.player.daemon.ResumeInstanceResponse.$Properties): android.player.daemon.ResumeInstanceResponse;
                 * }}
                 */
                ResumeInstanceResponse.create = function(properties) {
                    return new ResumeInstanceResponse(properties);
                };

                /**
                 * Encodes the specified ResumeInstanceResponse message. Does not implicitly {@link android.player.daemon.ResumeInstanceResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {android.player.daemon.ResumeInstanceResponse.$Properties} message ResumeInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ResumeInstanceResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state") && message.state !== 0)
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.state);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified ResumeInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.ResumeInstanceResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {android.player.daemon.ResumeInstanceResponse.$Properties} message ResumeInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ResumeInstanceResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a ResumeInstanceResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape} ResumeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ResumeInstanceResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.ResumeInstanceResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.state = value;
                                else
                                    delete message.state;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a ResumeInstanceResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape} ResumeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ResumeInstanceResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a ResumeInstanceResponse message.
                 * @function verify
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ResumeInstanceResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        if (typeof message.state !== "number" || (message.state | 0) !== message.state)
                            return "state: enum value expected";
                    return null;
                };

                /**
                 * Creates a ResumeInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.ResumeInstanceResponse} ResumeInstanceResponse
                 */
                ResumeInstanceResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.ResumeInstanceResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.ResumeInstanceResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.ResumeInstanceResponse();
                    if (object.state !== 0 && (typeof object.state !== "string" || $root.android.player.daemon.InstanceState[object.state] !== 0))
                        switch (object.state) {
                        case "INSTANCE_STATE_UNKNOWN":
                        case 0:
                            message.state = 0;
                            break;
                        case "INSTANCE_STATE_CREATED":
                        case 1:
                            message.state = 1;
                            break;
                        case "INSTANCE_STATE_RUNNING":
                        case 2:
                            message.state = 2;
                            break;
                        case "INSTANCE_STATE_FROZEN":
                        case 3:
                            message.state = 3;
                            break;
                        case "INSTANCE_STATE_DESTROYED":
                        case 4:
                            message.state = 4;
                            break;
                        case "INSTANCE_STATE_ERROR":
                        case 5:
                            message.state = 5;
                            break;
                        default:
                            if (typeof object.state === "number" && (object.state | 0) === object.state)
                                message.state = object.state;
                        }
                    return message;
                };

                /**
                 * Creates a plain object from a ResumeInstanceResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {android.player.daemon.ResumeInstanceResponse} message ResumeInstanceResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ResumeInstanceResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.state = options.enums === $String ? "INSTANCE_STATE_UNKNOWN" : 0;
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        object.state = options.enums === $String ? $root.android.player.daemon.InstanceState[message.state] === $undefined ? message.state : $root.android.player.daemon.InstanceState[message.state] : message.state;
                    return object;
                };

                /**
                 * Converts this ResumeInstanceResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ResumeInstanceResponse.prototype.toJSON = function() {
                    return ResumeInstanceResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for ResumeInstanceResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.ResumeInstanceResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                ResumeInstanceResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.ResumeInstanceResponse";
                };

                return ResumeInstanceResponse;
            })();

            daemon.DestroyInstanceRequest = (function() {

                /**
                 * Properties of a DestroyInstanceRequest.
                 * @typedef {Object} android.player.daemon.DestroyInstanceRequest.$Properties
                 * @property {string|null} [instance_id] DestroyInstanceRequest instance_id
                 * @property {boolean|null} [force] DestroyInstanceRequest force
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a DestroyInstanceRequest.
                 * @memberof android.player.daemon
                 * @interface IDestroyInstanceRequest
                 * @augments android.player.daemon.DestroyInstanceRequest.$Properties
                 * @deprecated Use android.player.daemon.DestroyInstanceRequest.$Properties instead.
                 */

                /**
                 * Shape of a DestroyInstanceRequest.
                 * @typedef {android.player.daemon.DestroyInstanceRequest.$Properties} android.player.daemon.DestroyInstanceRequest.$Shape
                 */

                /**
                 * Constructs a new DestroyInstanceRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a DestroyInstanceRequest.
                 * @constructor
                 * @param {android.player.daemon.DestroyInstanceRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var DestroyInstanceRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * DestroyInstanceRequest instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @instance
                 */
                DestroyInstanceRequest.prototype.instance_id = "";

                /**
                 * DestroyInstanceRequest force.
                 * @member {boolean} force
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @instance
                 */
                DestroyInstanceRequest.prototype.force = false;

                /**
                 * Creates a new DestroyInstanceRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {android.player.daemon.DestroyInstanceRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.DestroyInstanceRequest} DestroyInstanceRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.DestroyInstanceRequest.$Shape): android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape;
                 *   (properties?: android.player.daemon.DestroyInstanceRequest.$Properties): android.player.daemon.DestroyInstanceRequest;
                 * }}
                 */
                DestroyInstanceRequest.create = function(properties) {
                    return new DestroyInstanceRequest(properties);
                };

                /**
                 * Encodes the specified DestroyInstanceRequest message. Does not implicitly {@link android.player.daemon.DestroyInstanceRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {android.player.daemon.DestroyInstanceRequest.$Properties} message DestroyInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                DestroyInstanceRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.force != null && $Object.hasOwnProperty.call(message, "force") && message.force !== false)
                        writer.uint32(/* id 2, wireType 0 =*/16).bool(message.force);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified DestroyInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.DestroyInstanceRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {android.player.daemon.DestroyInstanceRequest.$Properties} message DestroyInstanceRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                DestroyInstanceRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a DestroyInstanceRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape} DestroyInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                DestroyInstanceRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.DestroyInstanceRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.bool())
                                    message.force = value;
                                else
                                    delete message.force;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a DestroyInstanceRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape} DestroyInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                DestroyInstanceRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a DestroyInstanceRequest message.
                 * @function verify
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                DestroyInstanceRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    if (message.force != null && $Object.hasOwnProperty.call(message, "force"))
                        if (typeof message.force !== "boolean")
                            return "force: boolean expected";
                    return null;
                };

                /**
                 * Creates a DestroyInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.DestroyInstanceRequest} DestroyInstanceRequest
                 */
                DestroyInstanceRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.DestroyInstanceRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.DestroyInstanceRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.DestroyInstanceRequest();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    if (object.force != null)
                        if (object.force)
                            message.force = $Boolean(object.force);
                    return message;
                };

                /**
                 * Creates a plain object from a DestroyInstanceRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {android.player.daemon.DestroyInstanceRequest} message DestroyInstanceRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                DestroyInstanceRequest.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.instance_id = "";
                        object.force = false;
                    }
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    if (message.force != null && $Object.hasOwnProperty.call(message, "force"))
                        object.force = message.force;
                    return object;
                };

                /**
                 * Converts this DestroyInstanceRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                DestroyInstanceRequest.prototype.toJSON = function() {
                    return DestroyInstanceRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for DestroyInstanceRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.DestroyInstanceRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                DestroyInstanceRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.DestroyInstanceRequest";
                };

                return DestroyInstanceRequest;
            })();

            daemon.DestroyInstanceResponse = (function() {

                /**
                 * Properties of a DestroyInstanceResponse.
                 * @typedef {Object} android.player.daemon.DestroyInstanceResponse.$Properties
                 * @property {boolean|null} [ok] DestroyInstanceResponse ok
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a DestroyInstanceResponse.
                 * @memberof android.player.daemon
                 * @interface IDestroyInstanceResponse
                 * @augments android.player.daemon.DestroyInstanceResponse.$Properties
                 * @deprecated Use android.player.daemon.DestroyInstanceResponse.$Properties instead.
                 */

                /**
                 * Shape of a DestroyInstanceResponse.
                 * @typedef {android.player.daemon.DestroyInstanceResponse.$Properties} android.player.daemon.DestroyInstanceResponse.$Shape
                 */

                /**
                 * Constructs a new DestroyInstanceResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a DestroyInstanceResponse.
                 * @constructor
                 * @param {android.player.daemon.DestroyInstanceResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var DestroyInstanceResponse = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * DestroyInstanceResponse ok.
                 * @member {boolean} ok
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @instance
                 */
                DestroyInstanceResponse.prototype.ok = false;

                /**
                 * Creates a new DestroyInstanceResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {android.player.daemon.DestroyInstanceResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.DestroyInstanceResponse} DestroyInstanceResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.DestroyInstanceResponse.$Shape): android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape;
                 *   (properties?: android.player.daemon.DestroyInstanceResponse.$Properties): android.player.daemon.DestroyInstanceResponse;
                 * }}
                 */
                DestroyInstanceResponse.create = function(properties) {
                    return new DestroyInstanceResponse(properties);
                };

                /**
                 * Encodes the specified DestroyInstanceResponse message. Does not implicitly {@link android.player.daemon.DestroyInstanceResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {android.player.daemon.DestroyInstanceResponse.$Properties} message DestroyInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                DestroyInstanceResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok") && message.ok !== false)
                        writer.uint32(/* id 1, wireType 0 =*/8).bool(message.ok);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified DestroyInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.DestroyInstanceResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {android.player.daemon.DestroyInstanceResponse.$Properties} message DestroyInstanceResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                DestroyInstanceResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a DestroyInstanceResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape} DestroyInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                DestroyInstanceResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.DestroyInstanceResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.bool())
                                    message.ok = value;
                                else
                                    delete message.ok;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a DestroyInstanceResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape} DestroyInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                DestroyInstanceResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a DestroyInstanceResponse message.
                 * @function verify
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                DestroyInstanceResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok"))
                        if (typeof message.ok !== "boolean")
                            return "ok: boolean expected";
                    return null;
                };

                /**
                 * Creates a DestroyInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.DestroyInstanceResponse} DestroyInstanceResponse
                 */
                DestroyInstanceResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.DestroyInstanceResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.DestroyInstanceResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.DestroyInstanceResponse();
                    if (object.ok != null)
                        if (object.ok)
                            message.ok = $Boolean(object.ok);
                    return message;
                };

                /**
                 * Creates a plain object from a DestroyInstanceResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {android.player.daemon.DestroyInstanceResponse} message DestroyInstanceResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                DestroyInstanceResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.ok = false;
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok"))
                        object.ok = message.ok;
                    return object;
                };

                /**
                 * Converts this DestroyInstanceResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                DestroyInstanceResponse.prototype.toJSON = function() {
                    return DestroyInstanceResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for DestroyInstanceResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.DestroyInstanceResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                DestroyInstanceResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.DestroyInstanceResponse";
                };

                return DestroyInstanceResponse;
            })();

            daemon.SetProxyRequest = (function() {

                /**
                 * Properties of a SetProxyRequest.
                 * @typedef {Object} android.player.daemon.SetProxyRequest.$Properties
                 * @property {string|null} [instance_id] SetProxyRequest instance_id
                 * @property {android.player.daemon.ProxyConfig.$Properties|null} [proxy] SetProxyRequest proxy
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a SetProxyRequest.
                 * @memberof android.player.daemon
                 * @interface ISetProxyRequest
                 * @augments android.player.daemon.SetProxyRequest.$Properties
                 * @deprecated Use android.player.daemon.SetProxyRequest.$Properties instead.
                 */

                /**
                 * Shape of a SetProxyRequest.
                 * @typedef {android.player.daemon.SetProxyRequest.$Properties} android.player.daemon.SetProxyRequest.$Shape
                 */

                /**
                 * Constructs a new SetProxyRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a SetProxyRequest.
                 * @constructor
                 * @param {android.player.daemon.SetProxyRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var SetProxyRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * SetProxyRequest instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.SetProxyRequest
                 * @instance
                 */
                SetProxyRequest.prototype.instance_id = "";

                /**
                 * SetProxyRequest proxy.
                 * @member {android.player.daemon.ProxyConfig.$Properties|null|undefined} proxy
                 * @memberof android.player.daemon.SetProxyRequest
                 * @instance
                 */
                SetProxyRequest.prototype.proxy = null;

                /**
                 * Creates a new SetProxyRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {android.player.daemon.SetProxyRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.SetProxyRequest} SetProxyRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.SetProxyRequest.$Shape): android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape;
                 *   (properties?: android.player.daemon.SetProxyRequest.$Properties): android.player.daemon.SetProxyRequest;
                 * }}
                 */
                SetProxyRequest.create = function(properties) {
                    return new SetProxyRequest(properties);
                };

                /**
                 * Encodes the specified SetProxyRequest message. Does not implicitly {@link android.player.daemon.SetProxyRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {android.player.daemon.SetProxyRequest.$Properties} message SetProxyRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProxyRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.proxy != null && $Object.hasOwnProperty.call(message, "proxy"))
                        $root.android.player.daemon.ProxyConfig.encode(message.proxy, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified SetProxyRequest message, length delimited. Does not implicitly {@link android.player.daemon.SetProxyRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {android.player.daemon.SetProxyRequest.$Properties} message SetProxyRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProxyRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a SetProxyRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape} SetProxyRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProxyRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.SetProxyRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 2)
                                    break;
                                message.proxy = $root.android.player.daemon.ProxyConfig.decode(reader, reader.size(), $undefined, _depth + 1, message.proxy);
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a SetProxyRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape} SetProxyRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProxyRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a SetProxyRequest message.
                 * @function verify
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SetProxyRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    if (message.proxy != null && $Object.hasOwnProperty.call(message, "proxy")) {
                        var error = $root.android.player.daemon.ProxyConfig.verify(message.proxy, _depth + 1);
                        if (error)
                            return "proxy." + error;
                    }
                    return null;
                };

                /**
                 * Creates a SetProxyRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.SetProxyRequest} SetProxyRequest
                 */
                SetProxyRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.SetProxyRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.SetProxyRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.SetProxyRequest();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    if (object.proxy != null) {
                        if (!$util.isObject(object.proxy))
                            throw $TypeError(".android.player.daemon.SetProxyRequest.proxy: object expected");
                        message.proxy = $root.android.player.daemon.ProxyConfig.fromObject(object.proxy, _depth + 1);
                    }
                    return message;
                };

                /**
                 * Creates a plain object from a SetProxyRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {android.player.daemon.SetProxyRequest} message SetProxyRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SetProxyRequest.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.instance_id = "";
                        object.proxy = null;
                    }
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    if (message.proxy != null && $Object.hasOwnProperty.call(message, "proxy"))
                        object.proxy = $root.android.player.daemon.ProxyConfig.toObject(message.proxy, options, _depth + 1);
                    return object;
                };

                /**
                 * Converts this SetProxyRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.SetProxyRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SetProxyRequest.prototype.toJSON = function() {
                    return SetProxyRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for SetProxyRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.SetProxyRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                SetProxyRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.SetProxyRequest";
                };

                return SetProxyRequest;
            })();

            daemon.SetProxyResponse = (function() {

                /**
                 * Properties of a SetProxyResponse.
                 * @typedef {Object} android.player.daemon.SetProxyResponse.$Properties
                 * @property {boolean|null} [ok] SetProxyResponse ok
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a SetProxyResponse.
                 * @memberof android.player.daemon
                 * @interface ISetProxyResponse
                 * @augments android.player.daemon.SetProxyResponse.$Properties
                 * @deprecated Use android.player.daemon.SetProxyResponse.$Properties instead.
                 */

                /**
                 * Shape of a SetProxyResponse.
                 * @typedef {android.player.daemon.SetProxyResponse.$Properties} android.player.daemon.SetProxyResponse.$Shape
                 */

                /**
                 * Constructs a new SetProxyResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a SetProxyResponse.
                 * @constructor
                 * @param {android.player.daemon.SetProxyResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var SetProxyResponse = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * SetProxyResponse ok.
                 * @member {boolean} ok
                 * @memberof android.player.daemon.SetProxyResponse
                 * @instance
                 */
                SetProxyResponse.prototype.ok = false;

                /**
                 * Creates a new SetProxyResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {android.player.daemon.SetProxyResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.SetProxyResponse} SetProxyResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.SetProxyResponse.$Shape): android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape;
                 *   (properties?: android.player.daemon.SetProxyResponse.$Properties): android.player.daemon.SetProxyResponse;
                 * }}
                 */
                SetProxyResponse.create = function(properties) {
                    return new SetProxyResponse(properties);
                };

                /**
                 * Encodes the specified SetProxyResponse message. Does not implicitly {@link android.player.daemon.SetProxyResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {android.player.daemon.SetProxyResponse.$Properties} message SetProxyResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProxyResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok") && message.ok !== false)
                        writer.uint32(/* id 1, wireType 0 =*/8).bool(message.ok);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified SetProxyResponse message, length delimited. Does not implicitly {@link android.player.daemon.SetProxyResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {android.player.daemon.SetProxyResponse.$Properties} message SetProxyResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProxyResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a SetProxyResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape} SetProxyResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProxyResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.SetProxyResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.bool())
                                    message.ok = value;
                                else
                                    delete message.ok;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a SetProxyResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape} SetProxyResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProxyResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a SetProxyResponse message.
                 * @function verify
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SetProxyResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok"))
                        if (typeof message.ok !== "boolean")
                            return "ok: boolean expected";
                    return null;
                };

                /**
                 * Creates a SetProxyResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.SetProxyResponse} SetProxyResponse
                 */
                SetProxyResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.SetProxyResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.SetProxyResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.SetProxyResponse();
                    if (object.ok != null)
                        if (object.ok)
                            message.ok = $Boolean(object.ok);
                    return message;
                };

                /**
                 * Creates a plain object from a SetProxyResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {android.player.daemon.SetProxyResponse} message SetProxyResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SetProxyResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.ok = false;
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok"))
                        object.ok = message.ok;
                    return object;
                };

                /**
                 * Converts this SetProxyResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.SetProxyResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SetProxyResponse.prototype.toJSON = function() {
                    return SetProxyResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for SetProxyResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.SetProxyResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                SetProxyResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.SetProxyResponse";
                };

                return SetProxyResponse;
            })();

            daemon.SetProfileRequest = (function() {

                /**
                 * Properties of a SetProfileRequest.
                 * @typedef {Object} android.player.daemon.SetProfileRequest.$Properties
                 * @property {string|null} [instance_id] SetProfileRequest instance_id
                 * @property {string|null} [profile_id] SetProfileRequest profile_id
                 * @property {android.player.daemon.MobileProfile.$Properties|null} [mobile] SetProfileRequest mobile
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a SetProfileRequest.
                 * @memberof android.player.daemon
                 * @interface ISetProfileRequest
                 * @augments android.player.daemon.SetProfileRequest.$Properties
                 * @deprecated Use android.player.daemon.SetProfileRequest.$Properties instead.
                 */

                /**
                 * Shape of a SetProfileRequest.
                 * @typedef {android.player.daemon.SetProfileRequest.$Properties} android.player.daemon.SetProfileRequest.$Shape
                 */

                /**
                 * Constructs a new SetProfileRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a SetProfileRequest.
                 * @constructor
                 * @param {android.player.daemon.SetProfileRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var SetProfileRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * SetProfileRequest instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.SetProfileRequest
                 * @instance
                 */
                SetProfileRequest.prototype.instance_id = "";

                /**
                 * SetProfileRequest profile_id.
                 * @member {string} profile_id
                 * @memberof android.player.daemon.SetProfileRequest
                 * @instance
                 */
                SetProfileRequest.prototype.profile_id = "";

                /**
                 * SetProfileRequest mobile.
                 * @member {android.player.daemon.MobileProfile.$Properties|null|undefined} mobile
                 * @memberof android.player.daemon.SetProfileRequest
                 * @instance
                 */
                SetProfileRequest.prototype.mobile = null;

                /**
                 * Creates a new SetProfileRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {android.player.daemon.SetProfileRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.SetProfileRequest} SetProfileRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.SetProfileRequest.$Shape): android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape;
                 *   (properties?: android.player.daemon.SetProfileRequest.$Properties): android.player.daemon.SetProfileRequest;
                 * }}
                 */
                SetProfileRequest.create = function(properties) {
                    return new SetProfileRequest(properties);
                };

                /**
                 * Encodes the specified SetProfileRequest message. Does not implicitly {@link android.player.daemon.SetProfileRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {android.player.daemon.SetProfileRequest.$Properties} message SetProfileRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProfileRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.profile_id != null && $Object.hasOwnProperty.call(message, "profile_id") && message.profile_id !== "")
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.profile_id);
                    if (message.mobile != null && $Object.hasOwnProperty.call(message, "mobile"))
                        $root.android.player.daemon.MobileProfile.encode(message.mobile, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified SetProfileRequest message, length delimited. Does not implicitly {@link android.player.daemon.SetProfileRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {android.player.daemon.SetProfileRequest.$Properties} message SetProfileRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProfileRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a SetProfileRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape} SetProfileRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProfileRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.SetProfileRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.profile_id = value;
                                else
                                    delete message.profile_id;
                                continue;
                            }
                        case 3: {
                                if (wireType !== 2)
                                    break;
                                message.mobile = $root.android.player.daemon.MobileProfile.decode(reader, reader.size(), $undefined, _depth + 1, message.mobile);
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a SetProfileRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape} SetProfileRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProfileRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a SetProfileRequest message.
                 * @function verify
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SetProfileRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    if (message.profile_id != null && $Object.hasOwnProperty.call(message, "profile_id"))
                        if (!$util.isString(message.profile_id))
                            return "profile_id: string expected";
                    if (message.mobile != null && $Object.hasOwnProperty.call(message, "mobile")) {
                        var error = $root.android.player.daemon.MobileProfile.verify(message.mobile, _depth + 1);
                        if (error)
                            return "mobile." + error;
                    }
                    return null;
                };

                /**
                 * Creates a SetProfileRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.SetProfileRequest} SetProfileRequest
                 */
                SetProfileRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.SetProfileRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.SetProfileRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.SetProfileRequest();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    if (object.profile_id != null)
                        if (typeof object.profile_id !== "string" || object.profile_id.length)
                            message.profile_id = $String(object.profile_id);
                    if (object.mobile != null) {
                        if (!$util.isObject(object.mobile))
                            throw $TypeError(".android.player.daemon.SetProfileRequest.mobile: object expected");
                        message.mobile = $root.android.player.daemon.MobileProfile.fromObject(object.mobile, _depth + 1);
                    }
                    return message;
                };

                /**
                 * Creates a plain object from a SetProfileRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {android.player.daemon.SetProfileRequest} message SetProfileRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SetProfileRequest.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.instance_id = "";
                        object.profile_id = "";
                        object.mobile = null;
                    }
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    if (message.profile_id != null && $Object.hasOwnProperty.call(message, "profile_id"))
                        object.profile_id = message.profile_id;
                    if (message.mobile != null && $Object.hasOwnProperty.call(message, "mobile"))
                        object.mobile = $root.android.player.daemon.MobileProfile.toObject(message.mobile, options, _depth + 1);
                    return object;
                };

                /**
                 * Converts this SetProfileRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.SetProfileRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SetProfileRequest.prototype.toJSON = function() {
                    return SetProfileRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for SetProfileRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.SetProfileRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                SetProfileRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.SetProfileRequest";
                };

                return SetProfileRequest;
            })();

            daemon.SetProfileResponse = (function() {

                /**
                 * Properties of a SetProfileResponse.
                 * @typedef {Object} android.player.daemon.SetProfileResponse.$Properties
                 * @property {boolean|null} [ok] SetProfileResponse ok
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a SetProfileResponse.
                 * @memberof android.player.daemon
                 * @interface ISetProfileResponse
                 * @augments android.player.daemon.SetProfileResponse.$Properties
                 * @deprecated Use android.player.daemon.SetProfileResponse.$Properties instead.
                 */

                /**
                 * Shape of a SetProfileResponse.
                 * @typedef {android.player.daemon.SetProfileResponse.$Properties} android.player.daemon.SetProfileResponse.$Shape
                 */

                /**
                 * Constructs a new SetProfileResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a SetProfileResponse.
                 * @constructor
                 * @param {android.player.daemon.SetProfileResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var SetProfileResponse = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * SetProfileResponse ok.
                 * @member {boolean} ok
                 * @memberof android.player.daemon.SetProfileResponse
                 * @instance
                 */
                SetProfileResponse.prototype.ok = false;

                /**
                 * Creates a new SetProfileResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {android.player.daemon.SetProfileResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.SetProfileResponse} SetProfileResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.SetProfileResponse.$Shape): android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape;
                 *   (properties?: android.player.daemon.SetProfileResponse.$Properties): android.player.daemon.SetProfileResponse;
                 * }}
                 */
                SetProfileResponse.create = function(properties) {
                    return new SetProfileResponse(properties);
                };

                /**
                 * Encodes the specified SetProfileResponse message. Does not implicitly {@link android.player.daemon.SetProfileResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {android.player.daemon.SetProfileResponse.$Properties} message SetProfileResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProfileResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok") && message.ok !== false)
                        writer.uint32(/* id 1, wireType 0 =*/8).bool(message.ok);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified SetProfileResponse message, length delimited. Does not implicitly {@link android.player.daemon.SetProfileResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {android.player.daemon.SetProfileResponse.$Properties} message SetProfileResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SetProfileResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a SetProfileResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape} SetProfileResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProfileResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.SetProfileResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.bool())
                                    message.ok = value;
                                else
                                    delete message.ok;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a SetProfileResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape} SetProfileResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SetProfileResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a SetProfileResponse message.
                 * @function verify
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SetProfileResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok"))
                        if (typeof message.ok !== "boolean")
                            return "ok: boolean expected";
                    return null;
                };

                /**
                 * Creates a SetProfileResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.SetProfileResponse} SetProfileResponse
                 */
                SetProfileResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.SetProfileResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.SetProfileResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.SetProfileResponse();
                    if (object.ok != null)
                        if (object.ok)
                            message.ok = $Boolean(object.ok);
                    return message;
                };

                /**
                 * Creates a plain object from a SetProfileResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {android.player.daemon.SetProfileResponse} message SetProfileResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SetProfileResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults)
                        object.ok = false;
                    if (message.ok != null && $Object.hasOwnProperty.call(message, "ok"))
                        object.ok = message.ok;
                    return object;
                };

                /**
                 * Converts this SetProfileResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.SetProfileResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SetProfileResponse.prototype.toJSON = function() {
                    return SetProfileResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for SetProfileResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.SetProfileResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                SetProfileResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.SetProfileResponse";
                };

                return SetProfileResponse;
            })();

            daemon.InstanceInfo = (function() {

                /**
                 * Properties of an InstanceInfo.
                 * @typedef {Object} android.player.daemon.InstanceInfo.$Properties
                 * @property {string|null} [instance_id] InstanceInfo instance_id
                 * @property {android.player.daemon.InstanceState|null} [state] InstanceInfo state
                 * @property {android.player.daemon.InstanceConfig.$Properties|null} [config] InstanceInfo config
                 * @property {number|Long|null} [uptime_ms] InstanceInfo uptime_ms
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of an InstanceInfo.
                 * @memberof android.player.daemon
                 * @interface IInstanceInfo
                 * @augments android.player.daemon.InstanceInfo.$Properties
                 * @deprecated Use android.player.daemon.InstanceInfo.$Properties instead.
                 */

                /**
                 * Shape of an InstanceInfo.
                 * @typedef {android.player.daemon.InstanceInfo.$Properties} android.player.daemon.InstanceInfo.$Shape
                 */

                /**
                 * Constructs a new InstanceInfo.
                 * @memberof android.player.daemon
                 * @classdesc Represents an InstanceInfo.
                 * @constructor
                 * @param {android.player.daemon.InstanceInfo.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var InstanceInfo = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * InstanceInfo instance_id.
                 * @member {string} instance_id
                 * @memberof android.player.daemon.InstanceInfo
                 * @instance
                 */
                InstanceInfo.prototype.instance_id = "";

                /**
                 * InstanceInfo state.
                 * @member {android.player.daemon.InstanceState} state
                 * @memberof android.player.daemon.InstanceInfo
                 * @instance
                 */
                InstanceInfo.prototype.state = 0;

                /**
                 * InstanceInfo config.
                 * @member {android.player.daemon.InstanceConfig.$Properties|null|undefined} config
                 * @memberof android.player.daemon.InstanceInfo
                 * @instance
                 */
                InstanceInfo.prototype.config = null;

                /**
                 * InstanceInfo uptime_ms.
                 * @member {number|Long} uptime_ms
                 * @memberof android.player.daemon.InstanceInfo
                 * @instance
                 */
                InstanceInfo.prototype.uptime_ms = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

                /**
                 * Creates a new InstanceInfo instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {android.player.daemon.InstanceInfo.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.InstanceInfo} InstanceInfo instance
                 * @type {{
                 *   (properties: android.player.daemon.InstanceInfo.$Shape): android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape;
                 *   (properties?: android.player.daemon.InstanceInfo.$Properties): android.player.daemon.InstanceInfo;
                 * }}
                 */
                InstanceInfo.create = function(properties) {
                    return new InstanceInfo(properties);
                };

                /**
                 * Encodes the specified InstanceInfo message. Does not implicitly {@link android.player.daemon.InstanceInfo.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {android.player.daemon.InstanceInfo.$Properties} message InstanceInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                InstanceInfo.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id") && message.instance_id !== "")
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.instance_id);
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state") && message.state !== 0)
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.state);
                    if (message.config != null && $Object.hasOwnProperty.call(message, "config"))
                        $root.android.player.daemon.InstanceConfig.encode(message.config, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
                    if (message.uptime_ms != null && $Object.hasOwnProperty.call(message, "uptime_ms") && (typeof message.uptime_ms === "object" ? message.uptime_ms.low || message.uptime_ms.high : message.uptime_ms !== 0))
                        writer.uint32(/* id 4, wireType 0 =*/32).int64(message.uptime_ms);
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified InstanceInfo message, length delimited. Does not implicitly {@link android.player.daemon.InstanceInfo.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {android.player.daemon.InstanceInfo.$Properties} message InstanceInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                InstanceInfo.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes an InstanceInfo message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape} InstanceInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                InstanceInfo.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message, value;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.InstanceInfo();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if ((value = reader.stringVerify()).length)
                                    message.instance_id = value;
                                else
                                    delete message.instance_id;
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                if (value = reader.int32())
                                    message.state = value;
                                else
                                    delete message.state;
                                continue;
                            }
                        case 3: {
                                if (wireType !== 2)
                                    break;
                                message.config = $root.android.player.daemon.InstanceConfig.decode(reader, reader.size(), $undefined, _depth + 1, message.config);
                                continue;
                            }
                        case 4: {
                                if (wireType !== 0)
                                    break;
                                if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                                    message.uptime_ms = value;
                                else
                                    delete message.uptime_ms;
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes an InstanceInfo message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape} InstanceInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                InstanceInfo.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies an InstanceInfo message.
                 * @function verify
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                InstanceInfo.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        if (!$util.isString(message.instance_id))
                            return "instance_id: string expected";
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        if (typeof message.state !== "number" || (message.state | 0) !== message.state)
                            return "state: enum value expected";
                    if (message.config != null && $Object.hasOwnProperty.call(message, "config")) {
                        var error = $root.android.player.daemon.InstanceConfig.verify(message.config, _depth + 1);
                        if (error)
                            return "config." + error;
                    }
                    if (message.uptime_ms != null && $Object.hasOwnProperty.call(message, "uptime_ms"))
                        if (!$util.isInteger(message.uptime_ms) && !(message.uptime_ms && $util.isInteger(message.uptime_ms.low) && $util.isInteger(message.uptime_ms.high)))
                            return "uptime_ms: integer|Long expected";
                    return null;
                };

                /**
                 * Creates an InstanceInfo message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.InstanceInfo} InstanceInfo
                 */
                InstanceInfo.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.InstanceInfo)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.InstanceInfo: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.InstanceInfo();
                    if (object.instance_id != null)
                        if (typeof object.instance_id !== "string" || object.instance_id.length)
                            message.instance_id = $String(object.instance_id);
                    if (object.state !== 0 && (typeof object.state !== "string" || $root.android.player.daemon.InstanceState[object.state] !== 0))
                        switch (object.state) {
                        case "INSTANCE_STATE_UNKNOWN":
                        case 0:
                            message.state = 0;
                            break;
                        case "INSTANCE_STATE_CREATED":
                        case 1:
                            message.state = 1;
                            break;
                        case "INSTANCE_STATE_RUNNING":
                        case 2:
                            message.state = 2;
                            break;
                        case "INSTANCE_STATE_FROZEN":
                        case 3:
                            message.state = 3;
                            break;
                        case "INSTANCE_STATE_DESTROYED":
                        case 4:
                            message.state = 4;
                            break;
                        case "INSTANCE_STATE_ERROR":
                        case 5:
                            message.state = 5;
                            break;
                        default:
                            if (typeof object.state === "number" && (object.state | 0) === object.state)
                                message.state = object.state;
                        }
                    if (object.config != null) {
                        if (!$util.isObject(object.config))
                            throw $TypeError(".android.player.daemon.InstanceInfo.config: object expected");
                        message.config = $root.android.player.daemon.InstanceConfig.fromObject(object.config, _depth + 1);
                    }
                    if (object.uptime_ms != null)
                        if (typeof object.uptime_ms === "object" ? object.uptime_ms.low || object.uptime_ms.high : $Number(object.uptime_ms) !== 0)
                            if ($util.Long)
                                message.uptime_ms = $util.Long.fromValue(object.uptime_ms, false);
                            else if (typeof object.uptime_ms === "string")
                                message.uptime_ms = $parseInt(object.uptime_ms, 10);
                            else if (typeof object.uptime_ms === "number")
                                message.uptime_ms = object.uptime_ms;
                            else if (typeof object.uptime_ms === "object")
                                message.uptime_ms = new $util.LongBits(object.uptime_ms.low >>> 0, object.uptime_ms.high >>> 0).toNumber();
                    return message;
                };

                /**
                 * Creates a plain object from an InstanceInfo message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {android.player.daemon.InstanceInfo} message InstanceInfo
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                InstanceInfo.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.defaults) {
                        object.instance_id = "";
                        object.state = options.enums === $String ? "INSTANCE_STATE_UNKNOWN" : 0;
                        object.config = null;
                        if ($util.Long) {
                            var long = new $util.Long(0, 0, false);
                            object.uptime_ms = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                        } else
                            object.uptime_ms = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                    }
                    if (message.instance_id != null && $Object.hasOwnProperty.call(message, "instance_id"))
                        object.instance_id = message.instance_id;
                    if (message.state != null && $Object.hasOwnProperty.call(message, "state"))
                        object.state = options.enums === $String ? $root.android.player.daemon.InstanceState[message.state] === $undefined ? message.state : $root.android.player.daemon.InstanceState[message.state] : message.state;
                    if (message.config != null && $Object.hasOwnProperty.call(message, "config"))
                        object.config = $root.android.player.daemon.InstanceConfig.toObject(message.config, options, _depth + 1);
                    if (message.uptime_ms != null && $Object.hasOwnProperty.call(message, "uptime_ms"))
                        if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                            object.uptime_ms = typeof message.uptime_ms === "number" ? $BigInt(message.uptime_ms) : $util.Long.fromBits(message.uptime_ms.low >>> 0, message.uptime_ms.high >>> 0, false).toBigInt();
                        else if (typeof message.uptime_ms === "number")
                            object.uptime_ms = options.longs === $String ? $String(message.uptime_ms) : message.uptime_ms;
                        else
                            object.uptime_ms = options.longs === $String ? $util.Long.prototype.toString.call(message.uptime_ms) : options.longs === $Number ? new $util.LongBits(message.uptime_ms.low >>> 0, message.uptime_ms.high >>> 0).toNumber() : message.uptime_ms;
                    return object;
                };

                /**
                 * Converts this InstanceInfo to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.InstanceInfo
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                InstanceInfo.prototype.toJSON = function() {
                    return InstanceInfo.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for InstanceInfo
                 * @function getTypeUrl
                 * @memberof android.player.daemon.InstanceInfo
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                InstanceInfo.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.InstanceInfo";
                };

                return InstanceInfo;
            })();

            daemon.ListInstancesRequest = (function() {

                /**
                 * Properties of a ListInstancesRequest.
                 * @typedef {Object} android.player.daemon.ListInstancesRequest.$Properties
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a ListInstancesRequest.
                 * @memberof android.player.daemon
                 * @interface IListInstancesRequest
                 * @augments android.player.daemon.ListInstancesRequest.$Properties
                 * @deprecated Use android.player.daemon.ListInstancesRequest.$Properties instead.
                 */

                /**
                 * Shape of a ListInstancesRequest.
                 * @typedef {android.player.daemon.ListInstancesRequest.$Properties} android.player.daemon.ListInstancesRequest.$Shape
                 */

                /**
                 * Constructs a new ListInstancesRequest.
                 * @memberof android.player.daemon
                 * @classdesc Represents a ListInstancesRequest.
                 * @constructor
                 * @param {android.player.daemon.ListInstancesRequest.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var ListInstancesRequest = function (properties) {
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * Creates a new ListInstancesRequest instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {android.player.daemon.ListInstancesRequest.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.ListInstancesRequest} ListInstancesRequest instance
                 * @type {{
                 *   (properties: android.player.daemon.ListInstancesRequest.$Shape): android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape;
                 *   (properties?: android.player.daemon.ListInstancesRequest.$Properties): android.player.daemon.ListInstancesRequest;
                 * }}
                 */
                ListInstancesRequest.create = function(properties) {
                    return new ListInstancesRequest(properties);
                };

                /**
                 * Encodes the specified ListInstancesRequest message. Does not implicitly {@link android.player.daemon.ListInstancesRequest.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {android.player.daemon.ListInstancesRequest.$Properties} message ListInstancesRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ListInstancesRequest.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified ListInstancesRequest message, length delimited. Does not implicitly {@link android.player.daemon.ListInstancesRequest.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {android.player.daemon.ListInstancesRequest.$Properties} message ListInstancesRequest message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ListInstancesRequest.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a ListInstancesRequest message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape} ListInstancesRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ListInstancesRequest.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.ListInstancesRequest();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        reader.skipType(tag & 7, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a ListInstancesRequest message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape} ListInstancesRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ListInstancesRequest.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a ListInstancesRequest message.
                 * @function verify
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ListInstancesRequest.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    return null;
                };

                /**
                 * Creates a ListInstancesRequest message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.ListInstancesRequest} ListInstancesRequest
                 */
                ListInstancesRequest.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.ListInstancesRequest)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.ListInstancesRequest: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    return new $root.android.player.daemon.ListInstancesRequest();
                };

                /**
                 * Creates a plain object from a ListInstancesRequest message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {android.player.daemon.ListInstancesRequest} message ListInstancesRequest
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ListInstancesRequest.toObject = function () {
                    return {};
                };

                /**
                 * Converts this ListInstancesRequest to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ListInstancesRequest.prototype.toJSON = function() {
                    return ListInstancesRequest.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for ListInstancesRequest
                 * @function getTypeUrl
                 * @memberof android.player.daemon.ListInstancesRequest
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                ListInstancesRequest.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.ListInstancesRequest";
                };

                return ListInstancesRequest;
            })();

            daemon.ListInstancesResponse = (function() {

                /**
                 * Properties of a ListInstancesResponse.
                 * @typedef {Object} android.player.daemon.ListInstancesResponse.$Properties
                 * @property {Array.<android.player.daemon.InstanceInfo.$Properties>|null} [instances] ListInstancesResponse instances
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a ListInstancesResponse.
                 * @memberof android.player.daemon
                 * @interface IListInstancesResponse
                 * @augments android.player.daemon.ListInstancesResponse.$Properties
                 * @deprecated Use android.player.daemon.ListInstancesResponse.$Properties instead.
                 */

                /**
                 * Shape of a ListInstancesResponse.
                 * @typedef {android.player.daemon.ListInstancesResponse.$Properties} android.player.daemon.ListInstancesResponse.$Shape
                 */

                /**
                 * Constructs a new ListInstancesResponse.
                 * @memberof android.player.daemon
                 * @classdesc Represents a ListInstancesResponse.
                 * @constructor
                 * @param {android.player.daemon.ListInstancesResponse.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var ListInstancesResponse = function (properties) {
                    this.instances = [];
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * ListInstancesResponse instances.
                 * @member {Array.<android.player.daemon.InstanceInfo.$Properties>} instances
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @instance
                 */
                ListInstancesResponse.prototype.instances = $util.emptyArray;

                /**
                 * Creates a new ListInstancesResponse instance using the specified properties.
                 * @function create
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {android.player.daemon.ListInstancesResponse.$Properties=} [properties] Properties to set
                 * @returns {android.player.daemon.ListInstancesResponse} ListInstancesResponse instance
                 * @type {{
                 *   (properties: android.player.daemon.ListInstancesResponse.$Shape): android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape;
                 *   (properties?: android.player.daemon.ListInstancesResponse.$Properties): android.player.daemon.ListInstancesResponse;
                 * }}
                 */
                ListInstancesResponse.create = function(properties) {
                    return new ListInstancesResponse(properties);
                };

                /**
                 * Encodes the specified ListInstancesResponse message. Does not implicitly {@link android.player.daemon.ListInstancesResponse.verify|verify} messages.
                 * @function encode
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {android.player.daemon.ListInstancesResponse.$Properties} message ListInstancesResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ListInstancesResponse.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.instances != null && message.instances.length)
                        for (var i = 0; i < message.instances.length; ++i)
                            $root.android.player.daemon.InstanceInfo.encode(message.instances[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified ListInstancesResponse message, length delimited. Does not implicitly {@link android.player.daemon.ListInstancesResponse.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {android.player.daemon.ListInstancesResponse.$Properties} message ListInstancesResponse message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ListInstancesResponse.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a ListInstancesResponse message from the specified reader or buffer.
                 * @function decode
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape} ListInstancesResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ListInstancesResponse.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var end, message;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.android.player.daemon.ListInstancesResponse();
                    while (reader.pos < end) {
                        var start = reader.pos;
                        var tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        var wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                if (!(message.instances && message.instances.length))
                                    message.instances = [];
                                message.instances.push($root.android.player.daemon.InstanceInfo.decode(reader, reader.size(), $undefined, _depth + 1));
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a ListInstancesResponse message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape} ListInstancesResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ListInstancesResponse.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a ListInstancesResponse message.
                 * @function verify
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ListInstancesResponse.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    if (message.instances != null && $Object.hasOwnProperty.call(message, "instances")) {
                        if (!$Array.isArray(message.instances))
                            return "instances: array expected";
                        for (var i = 0; i < message.instances.length; ++i) {
                            var error = $root.android.player.daemon.InstanceInfo.verify(message.instances[i], _depth + 1);
                            if (error)
                                return "instances." + error;
                        }
                    }
                    return null;
                };

                /**
                 * Creates a ListInstancesResponse message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {android.player.daemon.ListInstancesResponse} ListInstancesResponse
                 */
                ListInstancesResponse.fromObject = function (object, _depth) {
                    if (object instanceof $root.android.player.daemon.ListInstancesResponse)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".android.player.daemon.ListInstancesResponse: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.android.player.daemon.ListInstancesResponse();
                    if (object.instances) {
                        if (!$Array.isArray(object.instances))
                            throw $TypeError(".android.player.daemon.ListInstancesResponse.instances: array expected");
                        message.instances = $Array(object.instances.length);
                        for (var i = 0; i < object.instances.length; ++i) {
                            if (!$util.isObject(object.instances[i]))
                                throw $TypeError(".android.player.daemon.ListInstancesResponse.instances: object expected");
                            message.instances[i] = $root.android.player.daemon.InstanceInfo.fromObject(object.instances[i], _depth + 1);
                        }
                    }
                    return message;
                };

                /**
                 * Creates a plain object from a ListInstancesResponse message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {android.player.daemon.ListInstancesResponse} message ListInstancesResponse
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ListInstancesResponse.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.arrays || options.defaults)
                        object.instances = [];
                    if (message.instances && message.instances.length) {
                        object.instances = $Array(message.instances.length);
                        for (var j = 0; j < message.instances.length; ++j)
                            object.instances[j] = $root.android.player.daemon.InstanceInfo.toObject(message.instances[j], options, _depth + 1);
                    }
                    return object;
                };

                /**
                 * Converts this ListInstancesResponse to JSON.
                 * @function toJSON
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ListInstancesResponse.prototype.toJSON = function() {
                    return ListInstancesResponse.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for ListInstancesResponse
                 * @function getTypeUrl
                 * @memberof android.player.daemon.ListInstancesResponse
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                ListInstancesResponse.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/android.player.daemon.ListInstancesResponse";
                };

                return ListInstancesResponse;
            })();

            daemon.AndroidPlayerDaemon = (function() {

                /**
                 * Constructs a new AndroidPlayerDaemon service.
                 * @memberof android.player.daemon
                 * @classdesc Represents an AndroidPlayerDaemon
                 * @extends $protobuf.rpc.Service
                 * @constructor
                 * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
                 * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
                 * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
                 */
                var AndroidPlayerDaemon = function(rpcImpl, requestDelimited, responseDelimited) {
                    $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
                };

                $Object.defineProperty(AndroidPlayerDaemon.prototype = $Object.create($protobuf.rpc.Service.prototype), "constructor", { value: AndroidPlayerDaemon, writable: true, enumerable: false, configurable: true });

                /**
                 * Creates new AndroidPlayerDaemon service using the specified rpc implementation.
                 * @function create
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @static
                 * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
                 * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
                 * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
                 * @returns {AndroidPlayerDaemon} RPC service. Useful where requests and/or responses are streamed.
                 */
                AndroidPlayerDaemon.create = function(rpcImpl, requestDelimited, responseDelimited) {
                    return new this(rpcImpl, requestDelimited, responseDelimited);
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#createInstance}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef CreateInstanceCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.CreateInstanceResponse} [response] CreateInstanceResponse
                 */

                /**
                 * Calls CreateInstance.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef CreateInstance
                 * @type {{
                 *   (request: android.player.daemon.ICreateInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.CreateInstanceCallback): void;
                 *   (request: android.player.daemon.ICreateInstanceRequest): Promise<android.player.daemon.CreateInstanceResponse>;
                 *   readonly name: "CreateInstance";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/CreateInstance";
                 *   readonly requestType: "CreateInstanceRequest";
                 *   readonly responseType: "CreateInstanceResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls CreateInstance.
                 * @name android.player.daemon.AndroidPlayerDaemon#createInstance
                 * @type {android.player.daemon.AndroidPlayerDaemon.CreateInstance}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.createInstance = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.createInstance, $root.android.player.daemon.CreateInstanceRequest, $root.android.player.daemon.CreateInstanceResponse, request, callback);
                }, {
                    name: { value: "CreateInstance" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/CreateInstance" },
                    requestType: { value: "CreateInstanceRequest" },
                    responseType: { value: "CreateInstanceResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#startInstance}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef StartInstanceCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.StartInstanceResponse} [response] StartInstanceResponse
                 */

                /**
                 * Calls StartInstance.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef StartInstance
                 * @type {{
                 *   (request: android.player.daemon.IStartInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.StartInstanceCallback): void;
                 *   (request: android.player.daemon.IStartInstanceRequest): Promise<android.player.daemon.StartInstanceResponse>;
                 *   readonly name: "StartInstance";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/StartInstance";
                 *   readonly requestType: "StartInstanceRequest";
                 *   readonly responseType: "StartInstanceResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls StartInstance.
                 * @name android.player.daemon.AndroidPlayerDaemon#startInstance
                 * @type {android.player.daemon.AndroidPlayerDaemon.StartInstance}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.startInstance = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.startInstance, $root.android.player.daemon.StartInstanceRequest, $root.android.player.daemon.StartInstanceResponse, request, callback);
                }, {
                    name: { value: "StartInstance" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/StartInstance" },
                    requestType: { value: "StartInstanceRequest" },
                    responseType: { value: "StartInstanceResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#freezeInstance}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef FreezeInstanceCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.FreezeInstanceResponse} [response] FreezeInstanceResponse
                 */

                /**
                 * Calls FreezeInstance.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef FreezeInstance
                 * @type {{
                 *   (request: android.player.daemon.IFreezeInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.FreezeInstanceCallback): void;
                 *   (request: android.player.daemon.IFreezeInstanceRequest): Promise<android.player.daemon.FreezeInstanceResponse>;
                 *   readonly name: "FreezeInstance";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/FreezeInstance";
                 *   readonly requestType: "FreezeInstanceRequest";
                 *   readonly responseType: "FreezeInstanceResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls FreezeInstance.
                 * @name android.player.daemon.AndroidPlayerDaemon#freezeInstance
                 * @type {android.player.daemon.AndroidPlayerDaemon.FreezeInstance}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.freezeInstance = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.freezeInstance, $root.android.player.daemon.FreezeInstanceRequest, $root.android.player.daemon.FreezeInstanceResponse, request, callback);
                }, {
                    name: { value: "FreezeInstance" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/FreezeInstance" },
                    requestType: { value: "FreezeInstanceRequest" },
                    responseType: { value: "FreezeInstanceResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#resumeInstance}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef ResumeInstanceCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.ResumeInstanceResponse} [response] ResumeInstanceResponse
                 */

                /**
                 * Calls ResumeInstance.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef ResumeInstance
                 * @type {{
                 *   (request: android.player.daemon.IResumeInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.ResumeInstanceCallback): void;
                 *   (request: android.player.daemon.IResumeInstanceRequest): Promise<android.player.daemon.ResumeInstanceResponse>;
                 *   readonly name: "ResumeInstance";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/ResumeInstance";
                 *   readonly requestType: "ResumeInstanceRequest";
                 *   readonly responseType: "ResumeInstanceResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls ResumeInstance.
                 * @name android.player.daemon.AndroidPlayerDaemon#resumeInstance
                 * @type {android.player.daemon.AndroidPlayerDaemon.ResumeInstance}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.resumeInstance = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.resumeInstance, $root.android.player.daemon.ResumeInstanceRequest, $root.android.player.daemon.ResumeInstanceResponse, request, callback);
                }, {
                    name: { value: "ResumeInstance" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/ResumeInstance" },
                    requestType: { value: "ResumeInstanceRequest" },
                    responseType: { value: "ResumeInstanceResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#destroyInstance}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef DestroyInstanceCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.DestroyInstanceResponse} [response] DestroyInstanceResponse
                 */

                /**
                 * Calls DestroyInstance.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef DestroyInstance
                 * @type {{
                 *   (request: android.player.daemon.IDestroyInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.DestroyInstanceCallback): void;
                 *   (request: android.player.daemon.IDestroyInstanceRequest): Promise<android.player.daemon.DestroyInstanceResponse>;
                 *   readonly name: "DestroyInstance";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/DestroyInstance";
                 *   readonly requestType: "DestroyInstanceRequest";
                 *   readonly responseType: "DestroyInstanceResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls DestroyInstance.
                 * @name android.player.daemon.AndroidPlayerDaemon#destroyInstance
                 * @type {android.player.daemon.AndroidPlayerDaemon.DestroyInstance}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.destroyInstance = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.destroyInstance, $root.android.player.daemon.DestroyInstanceRequest, $root.android.player.daemon.DestroyInstanceResponse, request, callback);
                }, {
                    name: { value: "DestroyInstance" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/DestroyInstance" },
                    requestType: { value: "DestroyInstanceRequest" },
                    responseType: { value: "DestroyInstanceResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#setProxy}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef SetProxyCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.SetProxyResponse} [response] SetProxyResponse
                 */

                /**
                 * Calls SetProxy.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef SetProxy
                 * @type {{
                 *   (request: android.player.daemon.ISetProxyRequest, callback: android.player.daemon.AndroidPlayerDaemon.SetProxyCallback): void;
                 *   (request: android.player.daemon.ISetProxyRequest): Promise<android.player.daemon.SetProxyResponse>;
                 *   readonly name: "SetProxy";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/SetProxy";
                 *   readonly requestType: "SetProxyRequest";
                 *   readonly responseType: "SetProxyResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls SetProxy.
                 * @name android.player.daemon.AndroidPlayerDaemon#setProxy
                 * @type {android.player.daemon.AndroidPlayerDaemon.SetProxy}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.setProxy = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.setProxy, $root.android.player.daemon.SetProxyRequest, $root.android.player.daemon.SetProxyResponse, request, callback);
                }, {
                    name: { value: "SetProxy" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/SetProxy" },
                    requestType: { value: "SetProxyRequest" },
                    responseType: { value: "SetProxyResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#setProfile}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef SetProfileCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.SetProfileResponse} [response] SetProfileResponse
                 */

                /**
                 * Calls SetProfile.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef SetProfile
                 * @type {{
                 *   (request: android.player.daemon.ISetProfileRequest, callback: android.player.daemon.AndroidPlayerDaemon.SetProfileCallback): void;
                 *   (request: android.player.daemon.ISetProfileRequest): Promise<android.player.daemon.SetProfileResponse>;
                 *   readonly name: "SetProfile";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/SetProfile";
                 *   readonly requestType: "SetProfileRequest";
                 *   readonly responseType: "SetProfileResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls SetProfile.
                 * @name android.player.daemon.AndroidPlayerDaemon#setProfile
                 * @type {android.player.daemon.AndroidPlayerDaemon.SetProfile}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.setProfile = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.setProfile, $root.android.player.daemon.SetProfileRequest, $root.android.player.daemon.SetProfileResponse, request, callback);
                }, {
                    name: { value: "SetProfile" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/SetProfile" },
                    requestType: { value: "SetProfileRequest" },
                    responseType: { value: "SetProfileResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#listInstances}.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef ListInstancesCallback
                 * @type {function}
                 * @param {Error|null} error Error, if any
                 * @param {android.player.daemon.ListInstancesResponse} [response] ListInstancesResponse
                 */

                /**
                 * Calls ListInstances.
                 * @memberof android.player.daemon.AndroidPlayerDaemon
                 * @typedef ListInstances
                 * @type {{
                 *   (request: android.player.daemon.IListInstancesRequest, callback: android.player.daemon.AndroidPlayerDaemon.ListInstancesCallback): void;
                 *   (request: android.player.daemon.IListInstancesRequest): Promise<android.player.daemon.ListInstancesResponse>;
                 *   readonly name: "ListInstances";
                 *   readonly path: "/android.player.daemon.AndroidPlayerDaemon/ListInstances";
                 *   readonly requestType: "ListInstancesRequest";
                 *   readonly responseType: "ListInstancesResponse";
                 *   readonly requestStream: undefined;
                 *   readonly responseStream: undefined;
                 * }}
                 */

                /**
                 * Calls ListInstances.
                 * @name android.player.daemon.AndroidPlayerDaemon#listInstances
                 * @type {android.player.daemon.AndroidPlayerDaemon.ListInstances}
                 */
                $Object.defineProperties(AndroidPlayerDaemon.prototype.listInstances = function(request, callback) {
                    return $protobuf.rpc.Service.prototype.rpcCall.call(this, AndroidPlayerDaemon.prototype.listInstances, $root.android.player.daemon.ListInstancesRequest, $root.android.player.daemon.ListInstancesResponse, request, callback);
                }, {
                    name: { value: "ListInstances" },
                    path: { value: "/android.player.daemon.AndroidPlayerDaemon/ListInstances" },
                    requestType: { value: "ListInstancesRequest" },
                    responseType: { value: "ListInstancesResponse" },
                    requestStream: { value: $undefined },
                    responseStream: { value: $undefined }
                });

                return AndroidPlayerDaemon;
            })();

            return daemon;
        })();

        return player;
    })();

    return android;
})();

module.exports = $root;
