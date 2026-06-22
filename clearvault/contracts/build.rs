//! Odra contracts build script. Uses the `ODRA_MODULE` env var (set by
//! `cargo odra build`) to select which contract to compile to WASM.
pub fn main() {
    odra_build::build();
}
