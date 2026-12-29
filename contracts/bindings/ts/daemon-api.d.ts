import * as $protobuf from "protobufjs";
import Long = require("long");

/** Namespace android. */
export namespace android {

    /** Namespace player. */
    namespace player {

        /** Namespace daemon. */
        namespace daemon {

            /** InstanceMode enum. */
            enum InstanceMode {

                /** INSTANCE_MODE_UNSPECIFIED value */
                INSTANCE_MODE_UNSPECIFIED = 0,

                /** INSTANCE_MODE_PHONE value */
                INSTANCE_MODE_PHONE = 1,

                /** INSTANCE_MODE_TABLET value */
                INSTANCE_MODE_TABLET = 2,

                /** INSTANCE_MODE_WINDOWED value */
                INSTANCE_MODE_WINDOWED = 3,

                /** INSTANCE_MODE_FULLSCREEN value */
                INSTANCE_MODE_FULLSCREEN = 4,

                /** INSTANCE_MODE_HEADLESS value */
                INSTANCE_MODE_HEADLESS = 5
            }

            /** InstanceState enum. */
            enum InstanceState {

                /** INSTANCE_STATE_UNKNOWN value */
                INSTANCE_STATE_UNKNOWN = 0,

                /** INSTANCE_STATE_CREATED value */
                INSTANCE_STATE_CREATED = 1,

                /** INSTANCE_STATE_RUNNING value */
                INSTANCE_STATE_RUNNING = 2,

                /** INSTANCE_STATE_FROZEN value */
                INSTANCE_STATE_FROZEN = 3,

                /** INSTANCE_STATE_DESTROYED value */
                INSTANCE_STATE_DESTROYED = 4,

                /** INSTANCE_STATE_ERROR value */
                INSTANCE_STATE_ERROR = 5
            }

            /** Orientation enum. */
            enum Orientation {

                /** ORIENTATION_UNSPECIFIED value */
                ORIENTATION_UNSPECIFIED = 0,

                /** ORIENTATION_PORTRAIT value */
                ORIENTATION_PORTRAIT = 1,

                /** ORIENTATION_LANDSCAPE value */
                ORIENTATION_LANDSCAPE = 2,

                /** ORIENTATION_REVERSE_PORTRAIT value */
                ORIENTATION_REVERSE_PORTRAIT = 3,

                /** ORIENTATION_REVERSE_LANDSCAPE value */
                ORIENTATION_REVERSE_LANDSCAPE = 4
            }

            /** ProxyType enum. */
            enum ProxyType {

                /** PROXY_TYPE_NONE value */
                PROXY_TYPE_NONE = 0,

                /** PROXY_TYPE_HTTP value */
                PROXY_TYPE_HTTP = 1,

                /** PROXY_TYPE_HTTPS value */
                PROXY_TYPE_HTTPS = 2,

                /** PROXY_TYPE_SOCKS4 value */
                PROXY_TYPE_SOCKS4 = 3,

                /** PROXY_TYPE_SOCKS5 value */
                PROXY_TYPE_SOCKS5 = 4,

                /** PROXY_TYPE_SOCKS5_PASSWORD value */
                PROXY_TYPE_SOCKS5_PASSWORD = 5
            }

            /** DnsMode enum. */
            enum DnsMode {

                /** DNS_MODE_SYSTEM value */
                DNS_MODE_SYSTEM = 0,

                /** DNS_MODE_PROXY value */
                DNS_MODE_PROXY = 1,

                /** DNS_MODE_CUSTOM value */
                DNS_MODE_CUSTOM = 2
            }

            /**
             * Properties of a ProxyConfig.
             * @deprecated Use android.player.daemon.ProxyConfig.$Properties instead.
             */
            interface IProxyConfig extends android.player.daemon.ProxyConfig.$Properties {
            }

            /** Represents a ProxyConfig. */
            class ProxyConfig {

                /**
                 * Constructs a new ProxyConfig.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.ProxyConfig.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** ProxyConfig type. */
                type: android.player.daemon.ProxyType;

                /** ProxyConfig host. */
                host: string;

                /** ProxyConfig port. */
                port: number;

                /** ProxyConfig username. */
                username: string;

                /** ProxyConfig password. */
                password: string;

                /** ProxyConfig dns_mode. */
                dns_mode: android.player.daemon.DnsMode;

                /** ProxyConfig kill_switch. */
                kill_switch: boolean;

                /**
                 * Creates a new ProxyConfig instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ProxyConfig instance
                 */
                static create(properties: android.player.daemon.ProxyConfig.$Shape): android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape;
                static create(properties?: android.player.daemon.ProxyConfig.$Properties): android.player.daemon.ProxyConfig;

                /**
                 * Encodes the specified ProxyConfig message. Does not implicitly {@link android.player.daemon.ProxyConfig.verify|verify} messages.
                 * @param message ProxyConfig message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.ProxyConfig.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ProxyConfig message, length delimited. Does not implicitly {@link android.player.daemon.ProxyConfig.verify|verify} messages.
                 * @param message ProxyConfig message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.ProxyConfig.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ProxyConfig message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape} ProxyConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape;

                /**
                 * Decodes a ProxyConfig message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape} ProxyConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.ProxyConfig & android.player.daemon.ProxyConfig.$Shape;

                /**
                 * Verifies a ProxyConfig message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ProxyConfig message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ProxyConfig
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.ProxyConfig;

                /**
                 * Creates a plain object from a ProxyConfig message. Also converts values to other types if specified.
                 * @param message ProxyConfig
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.ProxyConfig, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ProxyConfig to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for ProxyConfig
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace ProxyConfig {

                /** Properties of a ProxyConfig. */
                interface $Properties {

                    /** ProxyConfig type */
                    type?: (android.player.daemon.ProxyType|null);

                    /** ProxyConfig host */
                    host?: (string|null);

                    /** ProxyConfig port */
                    port?: (number|null);

                    /** ProxyConfig username */
                    username?: (string|null);

                    /** ProxyConfig password */
                    password?: (string|null);

                    /** ProxyConfig dns_mode */
                    dns_mode?: (android.player.daemon.DnsMode|null);

                    /** ProxyConfig kill_switch */
                    kill_switch?: (boolean|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a ProxyConfig. */
                type $Shape = android.player.daemon.ProxyConfig.$Properties;
            }

            /**
             * Properties of a CpuLimit.
             * @deprecated Use android.player.daemon.CpuLimit.$Properties instead.
             */
            interface ICpuLimit extends android.player.daemon.CpuLimit.$Properties {
            }

            /** Represents a CpuLimit. */
            class CpuLimit {

                /**
                 * Constructs a new CpuLimit.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.CpuLimit.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** CpuLimit cores. */
                cores: number;

                /** CpuLimit percent. */
                percent: number;

                /**
                 * Creates a new CpuLimit instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CpuLimit instance
                 */
                static create(properties: android.player.daemon.CpuLimit.$Shape): android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape;
                static create(properties?: android.player.daemon.CpuLimit.$Properties): android.player.daemon.CpuLimit;

                /**
                 * Encodes the specified CpuLimit message. Does not implicitly {@link android.player.daemon.CpuLimit.verify|verify} messages.
                 * @param message CpuLimit message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.CpuLimit.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CpuLimit message, length delimited. Does not implicitly {@link android.player.daemon.CpuLimit.verify|verify} messages.
                 * @param message CpuLimit message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.CpuLimit.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CpuLimit message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape} CpuLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape;

                /**
                 * Decodes a CpuLimit message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape} CpuLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.CpuLimit & android.player.daemon.CpuLimit.$Shape;

                /**
                 * Verifies a CpuLimit message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CpuLimit message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CpuLimit
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.CpuLimit;

                /**
                 * Creates a plain object from a CpuLimit message. Also converts values to other types if specified.
                 * @param message CpuLimit
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.CpuLimit, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CpuLimit to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for CpuLimit
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace CpuLimit {

                /** Properties of a CpuLimit. */
                interface $Properties {

                    /** CpuLimit cores */
                    cores?: (number|null);

                    /** CpuLimit percent */
                    percent?: (number|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a CpuLimit. */
                type $Shape = android.player.daemon.CpuLimit.$Properties;
            }

            /**
             * Properties of a RamLimit.
             * @deprecated Use android.player.daemon.RamLimit.$Properties instead.
             */
            interface IRamLimit extends android.player.daemon.RamLimit.$Properties {
            }

            /** Represents a RamLimit. */
            class RamLimit {

                /**
                 * Constructs a new RamLimit.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.RamLimit.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** RamLimit max_mb. */
                max_mb: number;

                /** RamLimit swappiness. */
                swappiness: number;

                /**
                 * Creates a new RamLimit instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RamLimit instance
                 */
                static create(properties: android.player.daemon.RamLimit.$Shape): android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape;
                static create(properties?: android.player.daemon.RamLimit.$Properties): android.player.daemon.RamLimit;

                /**
                 * Encodes the specified RamLimit message. Does not implicitly {@link android.player.daemon.RamLimit.verify|verify} messages.
                 * @param message RamLimit message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.RamLimit.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RamLimit message, length delimited. Does not implicitly {@link android.player.daemon.RamLimit.verify|verify} messages.
                 * @param message RamLimit message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.RamLimit.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RamLimit message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape} RamLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape;

                /**
                 * Decodes a RamLimit message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape} RamLimit
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.RamLimit & android.player.daemon.RamLimit.$Shape;

                /**
                 * Verifies a RamLimit message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RamLimit message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RamLimit
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.RamLimit;

                /**
                 * Creates a plain object from a RamLimit message. Also converts values to other types if specified.
                 * @param message RamLimit
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.RamLimit, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RamLimit to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for RamLimit
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace RamLimit {

                /** Properties of a RamLimit. */
                interface $Properties {

                    /** RamLimit max_mb */
                    max_mb?: (number|null);

                    /** RamLimit swappiness */
                    swappiness?: (number|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a RamLimit. */
                type $Shape = android.player.daemon.RamLimit.$Properties;
            }

            /**
             * Properties of a MobileProfile.
             * @deprecated Use android.player.daemon.MobileProfile.$Properties instead.
             */
            interface IMobileProfile extends android.player.daemon.MobileProfile.$Properties {
            }

            /** Represents a MobileProfile. */
            class MobileProfile {

                /**
                 * Constructs a new MobileProfile.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.MobileProfile.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** MobileProfile model_preset. */
                model_preset: string;

                /** MobileProfile width. */
                width: number;

                /** MobileProfile height. */
                height: number;

                /** MobileProfile dpi. */
                dpi: number;

                /** MobileProfile refresh_hz. */
                refresh_hz: number;

                /** MobileProfile orientation. */
                orientation: android.player.daemon.Orientation;

                /** MobileProfile match_proxy_locale. */
                match_proxy_locale: boolean;

                /**
                 * Creates a new MobileProfile instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns MobileProfile instance
                 */
                static create(properties: android.player.daemon.MobileProfile.$Shape): android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape;
                static create(properties?: android.player.daemon.MobileProfile.$Properties): android.player.daemon.MobileProfile;

                /**
                 * Encodes the specified MobileProfile message. Does not implicitly {@link android.player.daemon.MobileProfile.verify|verify} messages.
                 * @param message MobileProfile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.MobileProfile.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified MobileProfile message, length delimited. Does not implicitly {@link android.player.daemon.MobileProfile.verify|verify} messages.
                 * @param message MobileProfile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.MobileProfile.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a MobileProfile message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape} MobileProfile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape;

                /**
                 * Decodes a MobileProfile message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape} MobileProfile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.MobileProfile & android.player.daemon.MobileProfile.$Shape;

                /**
                 * Verifies a MobileProfile message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a MobileProfile message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns MobileProfile
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.MobileProfile;

                /**
                 * Creates a plain object from a MobileProfile message. Also converts values to other types if specified.
                 * @param message MobileProfile
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.MobileProfile, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this MobileProfile to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for MobileProfile
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace MobileProfile {

                /** Properties of a MobileProfile. */
                interface $Properties {

                    /** MobileProfile model_preset */
                    model_preset?: (string|null);

                    /** MobileProfile width */
                    width?: (number|null);

                    /** MobileProfile height */
                    height?: (number|null);

                    /** MobileProfile dpi */
                    dpi?: (number|null);

                    /** MobileProfile refresh_hz */
                    refresh_hz?: (number|null);

                    /** MobileProfile orientation */
                    orientation?: (android.player.daemon.Orientation|null);

                    /** MobileProfile match_proxy_locale */
                    match_proxy_locale?: (boolean|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a MobileProfile. */
                type $Shape = android.player.daemon.MobileProfile.$Properties;
            }

            /**
             * Properties of a Size.
             * @deprecated Use android.player.daemon.Size.$Properties instead.
             */
            interface ISize extends android.player.daemon.Size.$Properties {
            }

            /** Represents a Size. */
            class Size {

                /**
                 * Constructs a new Size.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.Size.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** Size width. */
                width: number;

                /** Size height. */
                height: number;

                /**
                 * Creates a new Size instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Size instance
                 */
                static create(properties: android.player.daemon.Size.$Shape): android.player.daemon.Size & android.player.daemon.Size.$Shape;
                static create(properties?: android.player.daemon.Size.$Properties): android.player.daemon.Size;

                /**
                 * Encodes the specified Size message. Does not implicitly {@link android.player.daemon.Size.verify|verify} messages.
                 * @param message Size message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.Size.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Size message, length delimited. Does not implicitly {@link android.player.daemon.Size.verify|verify} messages.
                 * @param message Size message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.Size.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Size message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.Size & android.player.daemon.Size.$Shape} Size
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.Size & android.player.daemon.Size.$Shape;

                /**
                 * Decodes a Size message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.Size & android.player.daemon.Size.$Shape} Size
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.Size & android.player.daemon.Size.$Shape;

                /**
                 * Verifies a Size message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Size message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Size
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.Size;

                /**
                 * Creates a plain object from a Size message. Also converts values to other types if specified.
                 * @param message Size
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.Size, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Size to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for Size
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace Size {

                /** Properties of a Size. */
                interface $Properties {

                    /** Size width */
                    width?: (number|null);

                    /** Size height */
                    height?: (number|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a Size. */
                type $Shape = android.player.daemon.Size.$Properties;
            }

            /**
             * Properties of an InstanceConfig.
             * @deprecated Use android.player.daemon.InstanceConfig.$Properties instead.
             */
            interface IInstanceConfig extends android.player.daemon.InstanceConfig.$Properties {
            }

            /** Represents an InstanceConfig. */
            class InstanceConfig {

                /**
                 * Constructs a new InstanceConfig.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.InstanceConfig.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** InstanceConfig instance_id. */
                instance_id: string;

                /** InstanceConfig mode. */
                mode: android.player.daemon.InstanceMode;

                /** InstanceConfig profile_id. */
                profile_id: string;

                /** InstanceConfig resolution. */
                resolution?: (android.player.daemon.Size.$Properties|null);

                /** InstanceConfig dpi. */
                dpi: number;

                /** InstanceConfig refresh_hz. */
                refresh_hz: number;

                /** InstanceConfig cpu. */
                cpu?: (android.player.daemon.CpuLimit.$Properties|null);

                /** InstanceConfig ram. */
                ram?: (android.player.daemon.RamLimit.$Properties|null);

                /** InstanceConfig proxy. */
                proxy?: (android.player.daemon.ProxyConfig.$Properties|null);

                /** InstanceConfig auto_freeze. */
                auto_freeze: boolean;

                /** InstanceConfig auto_freeze_ms. */
                auto_freeze_ms: number;

                /** InstanceConfig mobile. */
                mobile?: (android.player.daemon.MobileProfile.$Properties|null);

                /**
                 * Creates a new InstanceConfig instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns InstanceConfig instance
                 */
                static create(properties: android.player.daemon.InstanceConfig.$Shape): android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape;
                static create(properties?: android.player.daemon.InstanceConfig.$Properties): android.player.daemon.InstanceConfig;

                /**
                 * Encodes the specified InstanceConfig message. Does not implicitly {@link android.player.daemon.InstanceConfig.verify|verify} messages.
                 * @param message InstanceConfig message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.InstanceConfig.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified InstanceConfig message, length delimited. Does not implicitly {@link android.player.daemon.InstanceConfig.verify|verify} messages.
                 * @param message InstanceConfig message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.InstanceConfig.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an InstanceConfig message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape} InstanceConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape;

                /**
                 * Decodes an InstanceConfig message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape} InstanceConfig
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.InstanceConfig & android.player.daemon.InstanceConfig.$Shape;

                /**
                 * Verifies an InstanceConfig message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an InstanceConfig message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns InstanceConfig
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.InstanceConfig;

                /**
                 * Creates a plain object from an InstanceConfig message. Also converts values to other types if specified.
                 * @param message InstanceConfig
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.InstanceConfig, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this InstanceConfig to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for InstanceConfig
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace InstanceConfig {

                /** Properties of an InstanceConfig. */
                interface $Properties {

                    /** InstanceConfig instance_id */
                    instance_id?: (string|null);

                    /** InstanceConfig mode */
                    mode?: (android.player.daemon.InstanceMode|null);

                    /** InstanceConfig profile_id */
                    profile_id?: (string|null);

                    /** InstanceConfig resolution */
                    resolution?: (android.player.daemon.Size.$Properties|null);

                    /** InstanceConfig dpi */
                    dpi?: (number|null);

                    /** InstanceConfig refresh_hz */
                    refresh_hz?: (number|null);

                    /** InstanceConfig cpu */
                    cpu?: (android.player.daemon.CpuLimit.$Properties|null);

                    /** InstanceConfig ram */
                    ram?: (android.player.daemon.RamLimit.$Properties|null);

                    /** InstanceConfig proxy */
                    proxy?: (android.player.daemon.ProxyConfig.$Properties|null);

                    /** InstanceConfig auto_freeze */
                    auto_freeze?: (boolean|null);

                    /** InstanceConfig auto_freeze_ms */
                    auto_freeze_ms?: (number|null);

                    /** InstanceConfig mobile */
                    mobile?: (android.player.daemon.MobileProfile.$Properties|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of an InstanceConfig. */
                type $Shape = android.player.daemon.InstanceConfig.$Properties;
            }

            /**
             * Properties of a CreateInstanceRequest.
             * @deprecated Use android.player.daemon.CreateInstanceRequest.$Properties instead.
             */
            interface ICreateInstanceRequest extends android.player.daemon.CreateInstanceRequest.$Properties {
            }

            /** Represents a CreateInstanceRequest. */
            class CreateInstanceRequest {

                /**
                 * Constructs a new CreateInstanceRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.CreateInstanceRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** CreateInstanceRequest config. */
                config?: (android.player.daemon.InstanceConfig.$Properties|null);

                /**
                 * Creates a new CreateInstanceRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CreateInstanceRequest instance
                 */
                static create(properties: android.player.daemon.CreateInstanceRequest.$Shape): android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape;
                static create(properties?: android.player.daemon.CreateInstanceRequest.$Properties): android.player.daemon.CreateInstanceRequest;

                /**
                 * Encodes the specified CreateInstanceRequest message. Does not implicitly {@link android.player.daemon.CreateInstanceRequest.verify|verify} messages.
                 * @param message CreateInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.CreateInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CreateInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.CreateInstanceRequest.verify|verify} messages.
                 * @param message CreateInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.CreateInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CreateInstanceRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape} CreateInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape;

                /**
                 * Decodes a CreateInstanceRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape} CreateInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.CreateInstanceRequest & android.player.daemon.CreateInstanceRequest.$Shape;

                /**
                 * Verifies a CreateInstanceRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CreateInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CreateInstanceRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.CreateInstanceRequest;

                /**
                 * Creates a plain object from a CreateInstanceRequest message. Also converts values to other types if specified.
                 * @param message CreateInstanceRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.CreateInstanceRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CreateInstanceRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for CreateInstanceRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace CreateInstanceRequest {

                /** Properties of a CreateInstanceRequest. */
                interface $Properties {

                    /** CreateInstanceRequest config */
                    config?: (android.player.daemon.InstanceConfig.$Properties|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a CreateInstanceRequest. */
                type $Shape = android.player.daemon.CreateInstanceRequest.$Properties;
            }

            /**
             * Properties of a CreateInstanceResponse.
             * @deprecated Use android.player.daemon.CreateInstanceResponse.$Properties instead.
             */
            interface ICreateInstanceResponse extends android.player.daemon.CreateInstanceResponse.$Properties {
            }

            /** Represents a CreateInstanceResponse. */
            class CreateInstanceResponse {

                /**
                 * Constructs a new CreateInstanceResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.CreateInstanceResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** CreateInstanceResponse instance_id. */
                instance_id: string;

                /** CreateInstanceResponse state. */
                state: android.player.daemon.InstanceState;

                /**
                 * Creates a new CreateInstanceResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CreateInstanceResponse instance
                 */
                static create(properties: android.player.daemon.CreateInstanceResponse.$Shape): android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape;
                static create(properties?: android.player.daemon.CreateInstanceResponse.$Properties): android.player.daemon.CreateInstanceResponse;

                /**
                 * Encodes the specified CreateInstanceResponse message. Does not implicitly {@link android.player.daemon.CreateInstanceResponse.verify|verify} messages.
                 * @param message CreateInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.CreateInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CreateInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.CreateInstanceResponse.verify|verify} messages.
                 * @param message CreateInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.CreateInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CreateInstanceResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape} CreateInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape;

                /**
                 * Decodes a CreateInstanceResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape} CreateInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.CreateInstanceResponse & android.player.daemon.CreateInstanceResponse.$Shape;

                /**
                 * Verifies a CreateInstanceResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CreateInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CreateInstanceResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.CreateInstanceResponse;

                /**
                 * Creates a plain object from a CreateInstanceResponse message. Also converts values to other types if specified.
                 * @param message CreateInstanceResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.CreateInstanceResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CreateInstanceResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for CreateInstanceResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace CreateInstanceResponse {

                /** Properties of a CreateInstanceResponse. */
                interface $Properties {

                    /** CreateInstanceResponse instance_id */
                    instance_id?: (string|null);

                    /** CreateInstanceResponse state */
                    state?: (android.player.daemon.InstanceState|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a CreateInstanceResponse. */
                type $Shape = android.player.daemon.CreateInstanceResponse.$Properties;
            }

            /**
             * Properties of a StartInstanceRequest.
             * @deprecated Use android.player.daemon.StartInstanceRequest.$Properties instead.
             */
            interface IStartInstanceRequest extends android.player.daemon.StartInstanceRequest.$Properties {
            }

            /** Represents a StartInstanceRequest. */
            class StartInstanceRequest {

                /**
                 * Constructs a new StartInstanceRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.StartInstanceRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** StartInstanceRequest instance_id. */
                instance_id: string;

                /**
                 * Creates a new StartInstanceRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns StartInstanceRequest instance
                 */
                static create(properties: android.player.daemon.StartInstanceRequest.$Shape): android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape;
                static create(properties?: android.player.daemon.StartInstanceRequest.$Properties): android.player.daemon.StartInstanceRequest;

                /**
                 * Encodes the specified StartInstanceRequest message. Does not implicitly {@link android.player.daemon.StartInstanceRequest.verify|verify} messages.
                 * @param message StartInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.StartInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified StartInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.StartInstanceRequest.verify|verify} messages.
                 * @param message StartInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.StartInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a StartInstanceRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape} StartInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape;

                /**
                 * Decodes a StartInstanceRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape} StartInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.StartInstanceRequest & android.player.daemon.StartInstanceRequest.$Shape;

                /**
                 * Verifies a StartInstanceRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a StartInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns StartInstanceRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.StartInstanceRequest;

                /**
                 * Creates a plain object from a StartInstanceRequest message. Also converts values to other types if specified.
                 * @param message StartInstanceRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.StartInstanceRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this StartInstanceRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for StartInstanceRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace StartInstanceRequest {

                /** Properties of a StartInstanceRequest. */
                interface $Properties {

                    /** StartInstanceRequest instance_id */
                    instance_id?: (string|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a StartInstanceRequest. */
                type $Shape = android.player.daemon.StartInstanceRequest.$Properties;
            }

            /**
             * Properties of a StartInstanceResponse.
             * @deprecated Use android.player.daemon.StartInstanceResponse.$Properties instead.
             */
            interface IStartInstanceResponse extends android.player.daemon.StartInstanceResponse.$Properties {
            }

            /** Represents a StartInstanceResponse. */
            class StartInstanceResponse {

                /**
                 * Constructs a new StartInstanceResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.StartInstanceResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** StartInstanceResponse state. */
                state: android.player.daemon.InstanceState;

                /**
                 * Creates a new StartInstanceResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns StartInstanceResponse instance
                 */
                static create(properties: android.player.daemon.StartInstanceResponse.$Shape): android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape;
                static create(properties?: android.player.daemon.StartInstanceResponse.$Properties): android.player.daemon.StartInstanceResponse;

                /**
                 * Encodes the specified StartInstanceResponse message. Does not implicitly {@link android.player.daemon.StartInstanceResponse.verify|verify} messages.
                 * @param message StartInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.StartInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified StartInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.StartInstanceResponse.verify|verify} messages.
                 * @param message StartInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.StartInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a StartInstanceResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape} StartInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape;

                /**
                 * Decodes a StartInstanceResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape} StartInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.StartInstanceResponse & android.player.daemon.StartInstanceResponse.$Shape;

                /**
                 * Verifies a StartInstanceResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a StartInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns StartInstanceResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.StartInstanceResponse;

                /**
                 * Creates a plain object from a StartInstanceResponse message. Also converts values to other types if specified.
                 * @param message StartInstanceResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.StartInstanceResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this StartInstanceResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for StartInstanceResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace StartInstanceResponse {

                /** Properties of a StartInstanceResponse. */
                interface $Properties {

                    /** StartInstanceResponse state */
                    state?: (android.player.daemon.InstanceState|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a StartInstanceResponse. */
                type $Shape = android.player.daemon.StartInstanceResponse.$Properties;
            }

            /**
             * Properties of a FreezeInstanceRequest.
             * @deprecated Use android.player.daemon.FreezeInstanceRequest.$Properties instead.
             */
            interface IFreezeInstanceRequest extends android.player.daemon.FreezeInstanceRequest.$Properties {
            }

            /** Represents a FreezeInstanceRequest. */
            class FreezeInstanceRequest {

                /**
                 * Constructs a new FreezeInstanceRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.FreezeInstanceRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** FreezeInstanceRequest instance_id. */
                instance_id: string;

                /**
                 * Creates a new FreezeInstanceRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FreezeInstanceRequest instance
                 */
                static create(properties: android.player.daemon.FreezeInstanceRequest.$Shape): android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape;
                static create(properties?: android.player.daemon.FreezeInstanceRequest.$Properties): android.player.daemon.FreezeInstanceRequest;

                /**
                 * Encodes the specified FreezeInstanceRequest message. Does not implicitly {@link android.player.daemon.FreezeInstanceRequest.verify|verify} messages.
                 * @param message FreezeInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.FreezeInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FreezeInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.FreezeInstanceRequest.verify|verify} messages.
                 * @param message FreezeInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.FreezeInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FreezeInstanceRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape} FreezeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape;

                /**
                 * Decodes a FreezeInstanceRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape} FreezeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.FreezeInstanceRequest & android.player.daemon.FreezeInstanceRequest.$Shape;

                /**
                 * Verifies a FreezeInstanceRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FreezeInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FreezeInstanceRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.FreezeInstanceRequest;

                /**
                 * Creates a plain object from a FreezeInstanceRequest message. Also converts values to other types if specified.
                 * @param message FreezeInstanceRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.FreezeInstanceRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FreezeInstanceRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for FreezeInstanceRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace FreezeInstanceRequest {

                /** Properties of a FreezeInstanceRequest. */
                interface $Properties {

                    /** FreezeInstanceRequest instance_id */
                    instance_id?: (string|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a FreezeInstanceRequest. */
                type $Shape = android.player.daemon.FreezeInstanceRequest.$Properties;
            }

            /**
             * Properties of a FreezeInstanceResponse.
             * @deprecated Use android.player.daemon.FreezeInstanceResponse.$Properties instead.
             */
            interface IFreezeInstanceResponse extends android.player.daemon.FreezeInstanceResponse.$Properties {
            }

            /** Represents a FreezeInstanceResponse. */
            class FreezeInstanceResponse {

                /**
                 * Constructs a new FreezeInstanceResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.FreezeInstanceResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** FreezeInstanceResponse state. */
                state: android.player.daemon.InstanceState;

                /**
                 * Creates a new FreezeInstanceResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FreezeInstanceResponse instance
                 */
                static create(properties: android.player.daemon.FreezeInstanceResponse.$Shape): android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape;
                static create(properties?: android.player.daemon.FreezeInstanceResponse.$Properties): android.player.daemon.FreezeInstanceResponse;

                /**
                 * Encodes the specified FreezeInstanceResponse message. Does not implicitly {@link android.player.daemon.FreezeInstanceResponse.verify|verify} messages.
                 * @param message FreezeInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.FreezeInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FreezeInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.FreezeInstanceResponse.verify|verify} messages.
                 * @param message FreezeInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.FreezeInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FreezeInstanceResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape} FreezeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape;

                /**
                 * Decodes a FreezeInstanceResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape} FreezeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.FreezeInstanceResponse & android.player.daemon.FreezeInstanceResponse.$Shape;

                /**
                 * Verifies a FreezeInstanceResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FreezeInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FreezeInstanceResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.FreezeInstanceResponse;

                /**
                 * Creates a plain object from a FreezeInstanceResponse message. Also converts values to other types if specified.
                 * @param message FreezeInstanceResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.FreezeInstanceResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FreezeInstanceResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for FreezeInstanceResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace FreezeInstanceResponse {

                /** Properties of a FreezeInstanceResponse. */
                interface $Properties {

                    /** FreezeInstanceResponse state */
                    state?: (android.player.daemon.InstanceState|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a FreezeInstanceResponse. */
                type $Shape = android.player.daemon.FreezeInstanceResponse.$Properties;
            }

            /**
             * Properties of a ResumeInstanceRequest.
             * @deprecated Use android.player.daemon.ResumeInstanceRequest.$Properties instead.
             */
            interface IResumeInstanceRequest extends android.player.daemon.ResumeInstanceRequest.$Properties {
            }

            /** Represents a ResumeInstanceRequest. */
            class ResumeInstanceRequest {

                /**
                 * Constructs a new ResumeInstanceRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.ResumeInstanceRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** ResumeInstanceRequest instance_id. */
                instance_id: string;

                /**
                 * Creates a new ResumeInstanceRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ResumeInstanceRequest instance
                 */
                static create(properties: android.player.daemon.ResumeInstanceRequest.$Shape): android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape;
                static create(properties?: android.player.daemon.ResumeInstanceRequest.$Properties): android.player.daemon.ResumeInstanceRequest;

                /**
                 * Encodes the specified ResumeInstanceRequest message. Does not implicitly {@link android.player.daemon.ResumeInstanceRequest.verify|verify} messages.
                 * @param message ResumeInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.ResumeInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ResumeInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.ResumeInstanceRequest.verify|verify} messages.
                 * @param message ResumeInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.ResumeInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ResumeInstanceRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape} ResumeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape;

                /**
                 * Decodes a ResumeInstanceRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape} ResumeInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.ResumeInstanceRequest & android.player.daemon.ResumeInstanceRequest.$Shape;

                /**
                 * Verifies a ResumeInstanceRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ResumeInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ResumeInstanceRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.ResumeInstanceRequest;

                /**
                 * Creates a plain object from a ResumeInstanceRequest message. Also converts values to other types if specified.
                 * @param message ResumeInstanceRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.ResumeInstanceRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ResumeInstanceRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for ResumeInstanceRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace ResumeInstanceRequest {

                /** Properties of a ResumeInstanceRequest. */
                interface $Properties {

                    /** ResumeInstanceRequest instance_id */
                    instance_id?: (string|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a ResumeInstanceRequest. */
                type $Shape = android.player.daemon.ResumeInstanceRequest.$Properties;
            }

            /**
             * Properties of a ResumeInstanceResponse.
             * @deprecated Use android.player.daemon.ResumeInstanceResponse.$Properties instead.
             */
            interface IResumeInstanceResponse extends android.player.daemon.ResumeInstanceResponse.$Properties {
            }

            /** Represents a ResumeInstanceResponse. */
            class ResumeInstanceResponse {

                /**
                 * Constructs a new ResumeInstanceResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.ResumeInstanceResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** ResumeInstanceResponse state. */
                state: android.player.daemon.InstanceState;

                /**
                 * Creates a new ResumeInstanceResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ResumeInstanceResponse instance
                 */
                static create(properties: android.player.daemon.ResumeInstanceResponse.$Shape): android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape;
                static create(properties?: android.player.daemon.ResumeInstanceResponse.$Properties): android.player.daemon.ResumeInstanceResponse;

                /**
                 * Encodes the specified ResumeInstanceResponse message. Does not implicitly {@link android.player.daemon.ResumeInstanceResponse.verify|verify} messages.
                 * @param message ResumeInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.ResumeInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ResumeInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.ResumeInstanceResponse.verify|verify} messages.
                 * @param message ResumeInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.ResumeInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ResumeInstanceResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape} ResumeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape;

                /**
                 * Decodes a ResumeInstanceResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape} ResumeInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.ResumeInstanceResponse & android.player.daemon.ResumeInstanceResponse.$Shape;

                /**
                 * Verifies a ResumeInstanceResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ResumeInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ResumeInstanceResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.ResumeInstanceResponse;

                /**
                 * Creates a plain object from a ResumeInstanceResponse message. Also converts values to other types if specified.
                 * @param message ResumeInstanceResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.ResumeInstanceResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ResumeInstanceResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for ResumeInstanceResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace ResumeInstanceResponse {

                /** Properties of a ResumeInstanceResponse. */
                interface $Properties {

                    /** ResumeInstanceResponse state */
                    state?: (android.player.daemon.InstanceState|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a ResumeInstanceResponse. */
                type $Shape = android.player.daemon.ResumeInstanceResponse.$Properties;
            }

            /**
             * Properties of a DestroyInstanceRequest.
             * @deprecated Use android.player.daemon.DestroyInstanceRequest.$Properties instead.
             */
            interface IDestroyInstanceRequest extends android.player.daemon.DestroyInstanceRequest.$Properties {
            }

            /** Represents a DestroyInstanceRequest. */
            class DestroyInstanceRequest {

                /**
                 * Constructs a new DestroyInstanceRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.DestroyInstanceRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** DestroyInstanceRequest instance_id. */
                instance_id: string;

                /** DestroyInstanceRequest force. */
                force: boolean;

                /**
                 * Creates a new DestroyInstanceRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns DestroyInstanceRequest instance
                 */
                static create(properties: android.player.daemon.DestroyInstanceRequest.$Shape): android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape;
                static create(properties?: android.player.daemon.DestroyInstanceRequest.$Properties): android.player.daemon.DestroyInstanceRequest;

                /**
                 * Encodes the specified DestroyInstanceRequest message. Does not implicitly {@link android.player.daemon.DestroyInstanceRequest.verify|verify} messages.
                 * @param message DestroyInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.DestroyInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified DestroyInstanceRequest message, length delimited. Does not implicitly {@link android.player.daemon.DestroyInstanceRequest.verify|verify} messages.
                 * @param message DestroyInstanceRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.DestroyInstanceRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a DestroyInstanceRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape} DestroyInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape;

                /**
                 * Decodes a DestroyInstanceRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape} DestroyInstanceRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.DestroyInstanceRequest & android.player.daemon.DestroyInstanceRequest.$Shape;

                /**
                 * Verifies a DestroyInstanceRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a DestroyInstanceRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns DestroyInstanceRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.DestroyInstanceRequest;

                /**
                 * Creates a plain object from a DestroyInstanceRequest message. Also converts values to other types if specified.
                 * @param message DestroyInstanceRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.DestroyInstanceRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this DestroyInstanceRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for DestroyInstanceRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace DestroyInstanceRequest {

                /** Properties of a DestroyInstanceRequest. */
                interface $Properties {

                    /** DestroyInstanceRequest instance_id */
                    instance_id?: (string|null);

                    /** DestroyInstanceRequest force */
                    force?: (boolean|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a DestroyInstanceRequest. */
                type $Shape = android.player.daemon.DestroyInstanceRequest.$Properties;
            }

            /**
             * Properties of a DestroyInstanceResponse.
             * @deprecated Use android.player.daemon.DestroyInstanceResponse.$Properties instead.
             */
            interface IDestroyInstanceResponse extends android.player.daemon.DestroyInstanceResponse.$Properties {
            }

            /** Represents a DestroyInstanceResponse. */
            class DestroyInstanceResponse {

                /**
                 * Constructs a new DestroyInstanceResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.DestroyInstanceResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** DestroyInstanceResponse ok. */
                ok: boolean;

                /**
                 * Creates a new DestroyInstanceResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns DestroyInstanceResponse instance
                 */
                static create(properties: android.player.daemon.DestroyInstanceResponse.$Shape): android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape;
                static create(properties?: android.player.daemon.DestroyInstanceResponse.$Properties): android.player.daemon.DestroyInstanceResponse;

                /**
                 * Encodes the specified DestroyInstanceResponse message. Does not implicitly {@link android.player.daemon.DestroyInstanceResponse.verify|verify} messages.
                 * @param message DestroyInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.DestroyInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified DestroyInstanceResponse message, length delimited. Does not implicitly {@link android.player.daemon.DestroyInstanceResponse.verify|verify} messages.
                 * @param message DestroyInstanceResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.DestroyInstanceResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a DestroyInstanceResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape} DestroyInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape;

                /**
                 * Decodes a DestroyInstanceResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape} DestroyInstanceResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.DestroyInstanceResponse & android.player.daemon.DestroyInstanceResponse.$Shape;

                /**
                 * Verifies a DestroyInstanceResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a DestroyInstanceResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns DestroyInstanceResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.DestroyInstanceResponse;

                /**
                 * Creates a plain object from a DestroyInstanceResponse message. Also converts values to other types if specified.
                 * @param message DestroyInstanceResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.DestroyInstanceResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this DestroyInstanceResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for DestroyInstanceResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace DestroyInstanceResponse {

                /** Properties of a DestroyInstanceResponse. */
                interface $Properties {

                    /** DestroyInstanceResponse ok */
                    ok?: (boolean|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a DestroyInstanceResponse. */
                type $Shape = android.player.daemon.DestroyInstanceResponse.$Properties;
            }

            /**
             * Properties of a SetProxyRequest.
             * @deprecated Use android.player.daemon.SetProxyRequest.$Properties instead.
             */
            interface ISetProxyRequest extends android.player.daemon.SetProxyRequest.$Properties {
            }

            /** Represents a SetProxyRequest. */
            class SetProxyRequest {

                /**
                 * Constructs a new SetProxyRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.SetProxyRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** SetProxyRequest instance_id. */
                instance_id: string;

                /** SetProxyRequest proxy. */
                proxy?: (android.player.daemon.ProxyConfig.$Properties|null);

                /**
                 * Creates a new SetProxyRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SetProxyRequest instance
                 */
                static create(properties: android.player.daemon.SetProxyRequest.$Shape): android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape;
                static create(properties?: android.player.daemon.SetProxyRequest.$Properties): android.player.daemon.SetProxyRequest;

                /**
                 * Encodes the specified SetProxyRequest message. Does not implicitly {@link android.player.daemon.SetProxyRequest.verify|verify} messages.
                 * @param message SetProxyRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.SetProxyRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SetProxyRequest message, length delimited. Does not implicitly {@link android.player.daemon.SetProxyRequest.verify|verify} messages.
                 * @param message SetProxyRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.SetProxyRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SetProxyRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape} SetProxyRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape;

                /**
                 * Decodes a SetProxyRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape} SetProxyRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.SetProxyRequest & android.player.daemon.SetProxyRequest.$Shape;

                /**
                 * Verifies a SetProxyRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SetProxyRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SetProxyRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.SetProxyRequest;

                /**
                 * Creates a plain object from a SetProxyRequest message. Also converts values to other types if specified.
                 * @param message SetProxyRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.SetProxyRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SetProxyRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for SetProxyRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace SetProxyRequest {

                /** Properties of a SetProxyRequest. */
                interface $Properties {

                    /** SetProxyRequest instance_id */
                    instance_id?: (string|null);

                    /** SetProxyRequest proxy */
                    proxy?: (android.player.daemon.ProxyConfig.$Properties|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a SetProxyRequest. */
                type $Shape = android.player.daemon.SetProxyRequest.$Properties;
            }

            /**
             * Properties of a SetProxyResponse.
             * @deprecated Use android.player.daemon.SetProxyResponse.$Properties instead.
             */
            interface ISetProxyResponse extends android.player.daemon.SetProxyResponse.$Properties {
            }

            /** Represents a SetProxyResponse. */
            class SetProxyResponse {

                /**
                 * Constructs a new SetProxyResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.SetProxyResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** SetProxyResponse ok. */
                ok: boolean;

                /**
                 * Creates a new SetProxyResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SetProxyResponse instance
                 */
                static create(properties: android.player.daemon.SetProxyResponse.$Shape): android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape;
                static create(properties?: android.player.daemon.SetProxyResponse.$Properties): android.player.daemon.SetProxyResponse;

                /**
                 * Encodes the specified SetProxyResponse message. Does not implicitly {@link android.player.daemon.SetProxyResponse.verify|verify} messages.
                 * @param message SetProxyResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.SetProxyResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SetProxyResponse message, length delimited. Does not implicitly {@link android.player.daemon.SetProxyResponse.verify|verify} messages.
                 * @param message SetProxyResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.SetProxyResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SetProxyResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape} SetProxyResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape;

                /**
                 * Decodes a SetProxyResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape} SetProxyResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.SetProxyResponse & android.player.daemon.SetProxyResponse.$Shape;

                /**
                 * Verifies a SetProxyResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SetProxyResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SetProxyResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.SetProxyResponse;

                /**
                 * Creates a plain object from a SetProxyResponse message. Also converts values to other types if specified.
                 * @param message SetProxyResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.SetProxyResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SetProxyResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for SetProxyResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace SetProxyResponse {

                /** Properties of a SetProxyResponse. */
                interface $Properties {

                    /** SetProxyResponse ok */
                    ok?: (boolean|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a SetProxyResponse. */
                type $Shape = android.player.daemon.SetProxyResponse.$Properties;
            }

            /**
             * Properties of a SetProfileRequest.
             * @deprecated Use android.player.daemon.SetProfileRequest.$Properties instead.
             */
            interface ISetProfileRequest extends android.player.daemon.SetProfileRequest.$Properties {
            }

            /** Represents a SetProfileRequest. */
            class SetProfileRequest {

                /**
                 * Constructs a new SetProfileRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.SetProfileRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** SetProfileRequest instance_id. */
                instance_id: string;

                /** SetProfileRequest profile_id. */
                profile_id: string;

                /** SetProfileRequest mobile. */
                mobile?: (android.player.daemon.MobileProfile.$Properties|null);

                /**
                 * Creates a new SetProfileRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SetProfileRequest instance
                 */
                static create(properties: android.player.daemon.SetProfileRequest.$Shape): android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape;
                static create(properties?: android.player.daemon.SetProfileRequest.$Properties): android.player.daemon.SetProfileRequest;

                /**
                 * Encodes the specified SetProfileRequest message. Does not implicitly {@link android.player.daemon.SetProfileRequest.verify|verify} messages.
                 * @param message SetProfileRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.SetProfileRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SetProfileRequest message, length delimited. Does not implicitly {@link android.player.daemon.SetProfileRequest.verify|verify} messages.
                 * @param message SetProfileRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.SetProfileRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SetProfileRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape} SetProfileRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape;

                /**
                 * Decodes a SetProfileRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape} SetProfileRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.SetProfileRequest & android.player.daemon.SetProfileRequest.$Shape;

                /**
                 * Verifies a SetProfileRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SetProfileRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SetProfileRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.SetProfileRequest;

                /**
                 * Creates a plain object from a SetProfileRequest message. Also converts values to other types if specified.
                 * @param message SetProfileRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.SetProfileRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SetProfileRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for SetProfileRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace SetProfileRequest {

                /** Properties of a SetProfileRequest. */
                interface $Properties {

                    /** SetProfileRequest instance_id */
                    instance_id?: (string|null);

                    /** SetProfileRequest profile_id */
                    profile_id?: (string|null);

                    /** SetProfileRequest mobile */
                    mobile?: (android.player.daemon.MobileProfile.$Properties|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a SetProfileRequest. */
                type $Shape = android.player.daemon.SetProfileRequest.$Properties;
            }

            /**
             * Properties of a SetProfileResponse.
             * @deprecated Use android.player.daemon.SetProfileResponse.$Properties instead.
             */
            interface ISetProfileResponse extends android.player.daemon.SetProfileResponse.$Properties {
            }

            /** Represents a SetProfileResponse. */
            class SetProfileResponse {

                /**
                 * Constructs a new SetProfileResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.SetProfileResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** SetProfileResponse ok. */
                ok: boolean;

                /**
                 * Creates a new SetProfileResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SetProfileResponse instance
                 */
                static create(properties: android.player.daemon.SetProfileResponse.$Shape): android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape;
                static create(properties?: android.player.daemon.SetProfileResponse.$Properties): android.player.daemon.SetProfileResponse;

                /**
                 * Encodes the specified SetProfileResponse message. Does not implicitly {@link android.player.daemon.SetProfileResponse.verify|verify} messages.
                 * @param message SetProfileResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.SetProfileResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SetProfileResponse message, length delimited. Does not implicitly {@link android.player.daemon.SetProfileResponse.verify|verify} messages.
                 * @param message SetProfileResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.SetProfileResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SetProfileResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape} SetProfileResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape;

                /**
                 * Decodes a SetProfileResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape} SetProfileResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.SetProfileResponse & android.player.daemon.SetProfileResponse.$Shape;

                /**
                 * Verifies a SetProfileResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SetProfileResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SetProfileResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.SetProfileResponse;

                /**
                 * Creates a plain object from a SetProfileResponse message. Also converts values to other types if specified.
                 * @param message SetProfileResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.SetProfileResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SetProfileResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for SetProfileResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace SetProfileResponse {

                /** Properties of a SetProfileResponse. */
                interface $Properties {

                    /** SetProfileResponse ok */
                    ok?: (boolean|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a SetProfileResponse. */
                type $Shape = android.player.daemon.SetProfileResponse.$Properties;
            }

            /**
             * Properties of an InstanceInfo.
             * @deprecated Use android.player.daemon.InstanceInfo.$Properties instead.
             */
            interface IInstanceInfo extends android.player.daemon.InstanceInfo.$Properties {
            }

            /** Represents an InstanceInfo. */
            class InstanceInfo {

                /**
                 * Constructs a new InstanceInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.InstanceInfo.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** InstanceInfo instance_id. */
                instance_id: string;

                /** InstanceInfo state. */
                state: android.player.daemon.InstanceState;

                /** InstanceInfo config. */
                config?: (android.player.daemon.InstanceConfig.$Properties|null);

                /** InstanceInfo uptime_ms. */
                uptime_ms: (number|Long);

                /**
                 * Creates a new InstanceInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns InstanceInfo instance
                 */
                static create(properties: android.player.daemon.InstanceInfo.$Shape): android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape;
                static create(properties?: android.player.daemon.InstanceInfo.$Properties): android.player.daemon.InstanceInfo;

                /**
                 * Encodes the specified InstanceInfo message. Does not implicitly {@link android.player.daemon.InstanceInfo.verify|verify} messages.
                 * @param message InstanceInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.InstanceInfo.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified InstanceInfo message, length delimited. Does not implicitly {@link android.player.daemon.InstanceInfo.verify|verify} messages.
                 * @param message InstanceInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.InstanceInfo.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an InstanceInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape} InstanceInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape;

                /**
                 * Decodes an InstanceInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape} InstanceInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.InstanceInfo & android.player.daemon.InstanceInfo.$Shape;

                /**
                 * Verifies an InstanceInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an InstanceInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns InstanceInfo
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.InstanceInfo;

                /**
                 * Creates a plain object from an InstanceInfo message. Also converts values to other types if specified.
                 * @param message InstanceInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.InstanceInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this InstanceInfo to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for InstanceInfo
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace InstanceInfo {

                /** Properties of an InstanceInfo. */
                interface $Properties {

                    /** InstanceInfo instance_id */
                    instance_id?: (string|null);

                    /** InstanceInfo state */
                    state?: (android.player.daemon.InstanceState|null);

                    /** InstanceInfo config */
                    config?: (android.player.daemon.InstanceConfig.$Properties|null);

                    /** InstanceInfo uptime_ms */
                    uptime_ms?: (number|Long|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of an InstanceInfo. */
                type $Shape = android.player.daemon.InstanceInfo.$Properties;
            }

            /**
             * Properties of a ListInstancesRequest.
             * @deprecated Use android.player.daemon.ListInstancesRequest.$Properties instead.
             */
            interface IListInstancesRequest extends android.player.daemon.ListInstancesRequest.$Properties {
            }

            /** Represents a ListInstancesRequest. */
            class ListInstancesRequest {

                /**
                 * Constructs a new ListInstancesRequest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.ListInstancesRequest.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /**
                 * Creates a new ListInstancesRequest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ListInstancesRequest instance
                 */
                static create(properties: android.player.daemon.ListInstancesRequest.$Shape): android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape;
                static create(properties?: android.player.daemon.ListInstancesRequest.$Properties): android.player.daemon.ListInstancesRequest;

                /**
                 * Encodes the specified ListInstancesRequest message. Does not implicitly {@link android.player.daemon.ListInstancesRequest.verify|verify} messages.
                 * @param message ListInstancesRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.ListInstancesRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ListInstancesRequest message, length delimited. Does not implicitly {@link android.player.daemon.ListInstancesRequest.verify|verify} messages.
                 * @param message ListInstancesRequest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.ListInstancesRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ListInstancesRequest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape} ListInstancesRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape;

                /**
                 * Decodes a ListInstancesRequest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape} ListInstancesRequest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.ListInstancesRequest & android.player.daemon.ListInstancesRequest.$Shape;

                /**
                 * Verifies a ListInstancesRequest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ListInstancesRequest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ListInstancesRequest
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.ListInstancesRequest;

                /**
                 * Creates a plain object from a ListInstancesRequest message. Also converts values to other types if specified.
                 * @param message ListInstancesRequest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.ListInstancesRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ListInstancesRequest to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for ListInstancesRequest
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace ListInstancesRequest {

                /** Properties of a ListInstancesRequest. */
                interface $Properties {

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a ListInstancesRequest. */
                type $Shape = android.player.daemon.ListInstancesRequest.$Properties;
            }

            /**
             * Properties of a ListInstancesResponse.
             * @deprecated Use android.player.daemon.ListInstancesResponse.$Properties instead.
             */
            interface IListInstancesResponse extends android.player.daemon.ListInstancesResponse.$Properties {
            }

            /** Represents a ListInstancesResponse. */
            class ListInstancesResponse {

                /**
                 * Constructs a new ListInstancesResponse.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: android.player.daemon.ListInstancesResponse.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** ListInstancesResponse instances. */
                instances: android.player.daemon.InstanceInfo.$Properties[];

                /**
                 * Creates a new ListInstancesResponse instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ListInstancesResponse instance
                 */
                static create(properties: android.player.daemon.ListInstancesResponse.$Shape): android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape;
                static create(properties?: android.player.daemon.ListInstancesResponse.$Properties): android.player.daemon.ListInstancesResponse;

                /**
                 * Encodes the specified ListInstancesResponse message. Does not implicitly {@link android.player.daemon.ListInstancesResponse.verify|verify} messages.
                 * @param message ListInstancesResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: android.player.daemon.ListInstancesResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ListInstancesResponse message, length delimited. Does not implicitly {@link android.player.daemon.ListInstancesResponse.verify|verify} messages.
                 * @param message ListInstancesResponse message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encodeDelimited(message: android.player.daemon.ListInstancesResponse.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ListInstancesResponse message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape} ListInstancesResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape;

                /**
                 * Decodes a ListInstancesResponse message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape} ListInstancesResponse
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): android.player.daemon.ListInstancesResponse & android.player.daemon.ListInstancesResponse.$Shape;

                /**
                 * Verifies a ListInstancesResponse message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ListInstancesResponse message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ListInstancesResponse
                 */
                static fromObject(object: { [k: string]: any }): android.player.daemon.ListInstancesResponse;

                /**
                 * Creates a plain object from a ListInstancesResponse message. Also converts values to other types if specified.
                 * @param message ListInstancesResponse
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: android.player.daemon.ListInstancesResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ListInstancesResponse to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for ListInstancesResponse
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace ListInstancesResponse {

                /** Properties of a ListInstancesResponse. */
                interface $Properties {

                    /** ListInstancesResponse instances */
                    instances?: (android.player.daemon.InstanceInfo.$Properties[]|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a ListInstancesResponse. */
                type $Shape = android.player.daemon.ListInstancesResponse.$Properties;
            }

            /** Represents an AndroidPlayerDaemon */
            class AndroidPlayerDaemon extends $protobuf.rpc.Service {

                /**
                 * Constructs a new AndroidPlayerDaemon service.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 */
                constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

                /**
                 * Creates new AndroidPlayerDaemon service using the specified rpc implementation.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 * @returns RPC service. Useful where requests and/or responses are streamed.
                 */
                static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): AndroidPlayerDaemon;

                /** Calls CreateInstance. */
                createInstance: android.player.daemon.AndroidPlayerDaemon.CreateInstance;

                /** Calls StartInstance. */
                startInstance: android.player.daemon.AndroidPlayerDaemon.StartInstance;

                /** Calls FreezeInstance. */
                freezeInstance: android.player.daemon.AndroidPlayerDaemon.FreezeInstance;

                /** Calls ResumeInstance. */
                resumeInstance: android.player.daemon.AndroidPlayerDaemon.ResumeInstance;

                /** Calls DestroyInstance. */
                destroyInstance: android.player.daemon.AndroidPlayerDaemon.DestroyInstance;

                /** Calls SetProxy. */
                setProxy: android.player.daemon.AndroidPlayerDaemon.SetProxy;

                /** Calls SetProfile. */
                setProfile: android.player.daemon.AndroidPlayerDaemon.SetProfile;

                /** Calls ListInstances. */
                listInstances: android.player.daemon.AndroidPlayerDaemon.ListInstances;
            }

            namespace AndroidPlayerDaemon {

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#createInstance}.
                 * @param error Error, if any
                 * @param [response] CreateInstanceResponse
                 */
                type CreateInstanceCallback = (error: (Error|null), response?: android.player.daemon.CreateInstanceResponse) => void;

                /** Calls CreateInstance. */
                type CreateInstance = {
                  (request: android.player.daemon.ICreateInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.CreateInstanceCallback): void;
                  (request: android.player.daemon.ICreateInstanceRequest): Promise<android.player.daemon.CreateInstanceResponse>;
                  readonly name: "CreateInstance";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/CreateInstance";
                  readonly requestType: "CreateInstanceRequest";
                  readonly responseType: "CreateInstanceResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#startInstance}.
                 * @param error Error, if any
                 * @param [response] StartInstanceResponse
                 */
                type StartInstanceCallback = (error: (Error|null), response?: android.player.daemon.StartInstanceResponse) => void;

                /** Calls StartInstance. */
                type StartInstance = {
                  (request: android.player.daemon.IStartInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.StartInstanceCallback): void;
                  (request: android.player.daemon.IStartInstanceRequest): Promise<android.player.daemon.StartInstanceResponse>;
                  readonly name: "StartInstance";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/StartInstance";
                  readonly requestType: "StartInstanceRequest";
                  readonly responseType: "StartInstanceResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#freezeInstance}.
                 * @param error Error, if any
                 * @param [response] FreezeInstanceResponse
                 */
                type FreezeInstanceCallback = (error: (Error|null), response?: android.player.daemon.FreezeInstanceResponse) => void;

                /** Calls FreezeInstance. */
                type FreezeInstance = {
                  (request: android.player.daemon.IFreezeInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.FreezeInstanceCallback): void;
                  (request: android.player.daemon.IFreezeInstanceRequest): Promise<android.player.daemon.FreezeInstanceResponse>;
                  readonly name: "FreezeInstance";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/FreezeInstance";
                  readonly requestType: "FreezeInstanceRequest";
                  readonly responseType: "FreezeInstanceResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#resumeInstance}.
                 * @param error Error, if any
                 * @param [response] ResumeInstanceResponse
                 */
                type ResumeInstanceCallback = (error: (Error|null), response?: android.player.daemon.ResumeInstanceResponse) => void;

                /** Calls ResumeInstance. */
                type ResumeInstance = {
                  (request: android.player.daemon.IResumeInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.ResumeInstanceCallback): void;
                  (request: android.player.daemon.IResumeInstanceRequest): Promise<android.player.daemon.ResumeInstanceResponse>;
                  readonly name: "ResumeInstance";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/ResumeInstance";
                  readonly requestType: "ResumeInstanceRequest";
                  readonly responseType: "ResumeInstanceResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#destroyInstance}.
                 * @param error Error, if any
                 * @param [response] DestroyInstanceResponse
                 */
                type DestroyInstanceCallback = (error: (Error|null), response?: android.player.daemon.DestroyInstanceResponse) => void;

                /** Calls DestroyInstance. */
                type DestroyInstance = {
                  (request: android.player.daemon.IDestroyInstanceRequest, callback: android.player.daemon.AndroidPlayerDaemon.DestroyInstanceCallback): void;
                  (request: android.player.daemon.IDestroyInstanceRequest): Promise<android.player.daemon.DestroyInstanceResponse>;
                  readonly name: "DestroyInstance";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/DestroyInstance";
                  readonly requestType: "DestroyInstanceRequest";
                  readonly responseType: "DestroyInstanceResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#setProxy}.
                 * @param error Error, if any
                 * @param [response] SetProxyResponse
                 */
                type SetProxyCallback = (error: (Error|null), response?: android.player.daemon.SetProxyResponse) => void;

                /** Calls SetProxy. */
                type SetProxy = {
                  (request: android.player.daemon.ISetProxyRequest, callback: android.player.daemon.AndroidPlayerDaemon.SetProxyCallback): void;
                  (request: android.player.daemon.ISetProxyRequest): Promise<android.player.daemon.SetProxyResponse>;
                  readonly name: "SetProxy";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/SetProxy";
                  readonly requestType: "SetProxyRequest";
                  readonly responseType: "SetProxyResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#setProfile}.
                 * @param error Error, if any
                 * @param [response] SetProfileResponse
                 */
                type SetProfileCallback = (error: (Error|null), response?: android.player.daemon.SetProfileResponse) => void;

                /** Calls SetProfile. */
                type SetProfile = {
                  (request: android.player.daemon.ISetProfileRequest, callback: android.player.daemon.AndroidPlayerDaemon.SetProfileCallback): void;
                  (request: android.player.daemon.ISetProfileRequest): Promise<android.player.daemon.SetProfileResponse>;
                  readonly name: "SetProfile";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/SetProfile";
                  readonly requestType: "SetProfileRequest";
                  readonly responseType: "SetProfileResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };

                /**
                 * Callback as used by {@link android.player.daemon.AndroidPlayerDaemon#listInstances}.
                 * @param error Error, if any
                 * @param [response] ListInstancesResponse
                 */
                type ListInstancesCallback = (error: (Error|null), response?: android.player.daemon.ListInstancesResponse) => void;

                /** Calls ListInstances. */
                type ListInstances = {
                  (request: android.player.daemon.IListInstancesRequest, callback: android.player.daemon.AndroidPlayerDaemon.ListInstancesCallback): void;
                  (request: android.player.daemon.IListInstancesRequest): Promise<android.player.daemon.ListInstancesResponse>;
                  readonly name: "ListInstances";
                  readonly path: "/android.player.daemon.AndroidPlayerDaemon/ListInstances";
                  readonly requestType: "ListInstancesRequest";
                  readonly responseType: "ListInstancesResponse";
                  readonly requestStream: undefined;
                  readonly responseStream: undefined;
                };
            }
        }
    }
}
