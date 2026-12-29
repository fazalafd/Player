#!/usr/bin/env python3
"""grpc_client.py — minimal gRPC lifecycle client for the core daemon.
Usage: grpc_client.py <instance_id> <create|start|freeze|resume|destroy|set_proxy|set_profile> [json_args]
"""
import sys, json, grpc, importlib.util, pathlib

def load_binding(root):
    spec = importlib.util.spec_from_file_location(
        "daemon_pb2", f"{root}/contracts/bindings/rust/../proto/gen/daemon_pb2.py"
    ) if False else None
    # The Rust bindings generate code; a Python pb2 is expected at contracts/proto/gen.
    sys.path.insert(0, f"{root}/contracts/proto/gen")
    import daemon_pb2, daemon_pb2_grpc
    return daemon_pb2, daemon_pb2_grpc

def main():
    iid, op = sys.argv[1], sys.argv[2]
    args = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}
    root = sys.argv[4] if len(sys.argv) > 4 else str(pathlib.Path(__file__).resolve().parents[1])
    d2, g = load_binding(root)
    sock = "/run/android-player/daemon.sock"
    chan = grpc.insecure_channel("unix://" + sock)
    stub = g.AndroidPlayerDaemonStub(chan)
    fn = getattr(stub, op + "_instance", None) or (
        getattr(stub, op + "_profile", None) if op == "set_profile" else None
    )
    if op == "create":
        req = d2.CreateInstanceRequest(**args)
        r = stub.CreateInstance(req); print("created", r.instance_id or iid)
    else:
        req = d2.InstanceRequest(instance_id=iid, **args)
        fn(req)
        print(op, "ok")

if __name__ == "__main__":
    main()
