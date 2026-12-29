// Contract smoke test: exercises the generated protobuf bindings and the ABI
// type mirrors. Type-checked with `tsc -p .` (strict, noEmit).

import { android } from "./daemon-api";
import {
  ShmFrameHeader,
  ShmFrameFormat,
  InputTouchEvent,
  InputToolType,
  InputEventHeader,
  InputEventType,
  InputTouchAction,
} from "./abi";

import d = android.player.daemon;

// ---- Protobuf (daemon-api.proto) bindings ----

const proxy: d.IProxyConfig = {
  type: 2, // PROXY_TYPE_HTTPS
  host: "127.0.0.1",
  port: 443,
  username: "player",
  password: "redacted",
  dns_mode: 1, // DNS_MODE_PROXY
  kill_switch: true,
};

const mobile: d.IMobileProfile = {
  model_preset: "pixel_7",
  width: 1080,
  height: 2400,
  dpi: 480,
  refresh_hz: 90,
  orientation: 1, // ORIENTATION_PORTRAIT
  match_proxy_locale: true,
};

const config: d.IInstanceConfig = {
  instance_id: "", // assigned by daemon on create
  mode: 1, // INSTANCE_MODE_PHONE
  profile_id: "pixel_7_default",
  resolution: { width: 1080, height: 2400 },
  dpi: 480,
  refresh_hz: 90,
  cpu: { cores: 4, percent: 500 },
  ram: { max_mb: 2048, swappiness: 10 },
  proxy,
  auto_freeze: true,
  auto_freeze_ms: 30000,
  mobile,
};

const createReq: d.ICreateInstanceRequest = { config };
const createResp: d.ICreateInstanceResponse = {
  instance_id: "inst_0001",
  state: d.InstanceState.INSTANCE_STATE_CREATED,
};

const setProxyReq: d.ISetProxyRequest = {
  instance_id: createResp.instance_id,
  proxy,
};

const setProfileReq: d.ISetProfileRequest = {
  instance_id: createResp.instance_id,
  profile_id: "pixel_7_default",
  mobile,
};

const listResp: d.IListInstancesResponse = {
  instances: [
    {
      instance_id: createResp.instance_id,
      state: createResp.state,
      config,
      uptime_ms: 0,
    },
  ],
};

void createReq;
void createResp;
void setProxyReq;
void setProfileReq;
void listResp;

// ---- ABI header mirrors ----

const frame: ShmFrameHeader = {
  width: 1920,
  height: 1080,
  stride: 7680,
  format: ShmFrameFormat.Rgba8888,
  fence_fd: -1,
  pad0: 0,
  seq: 1,
  timestamp_ns: 1_234_567_890,
  dma_buf_id: 7,
  dma_buf_offset: 0,
  dma_buf_size: 0,
  flags: 0,
};

const touch: InputTouchEvent = {
  hdr: {
    type: InputEventType.Touch,
    size: 80,
    timestamp_ns: 0,
    device_id: 1,
    sequence: 1,
  },
  action: InputTouchAction.Down,
  tool_type: InputToolType.Finger,
  pointer_id: 0,
  pointer_count: 1,
  button_state: 1,
  x: 0.5,
  y: 0.5,
  pressure: 1.0,
  size: 1.0,
  major: 8.0,
  minor: 8.0,
  orientation: 0.0,
  pad: 0,
};

void frame;
void touch;

console.log("TypeScript contract bindings type-check OK");
