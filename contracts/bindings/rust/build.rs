fn main() {
    // Regenerate whenever the proto contract changes.
    println!("cargo:rerun-if-changed=../../proto/daemon-api.proto");

    tonic_build::compile_protos("../../proto/daemon-api.proto")
        .expect("tonic-build failed to compile daemon-api.proto");
}
