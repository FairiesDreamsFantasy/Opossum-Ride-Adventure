# Native_And_Offline — Multi-Language Physical Media & Digital Copy Copyleft Core (Opossum Ride Adventure)

Real native and offline code implementing the GNU GPL v3 Copyleft Enforcement & Physical-Media Forensics engine for **Opossum Ride Adventure** across multiple non-TypeScript languages:

- **`C/`**: C99 standalone library (`opossum_copyleft_core.h`, `opossum_copyleft_core.c`, `test_opossum_c_core.c`) for physical disc autoruns, FreeDOS, homebrew loaders, and embedded C engines.
- **`Cpp/`**: C++17 OOP forensic engine (`OpossumCopyleftEngine.hpp`, `OpossumCopyleftEngine.cpp`, `test_opossum_cpp_engine.cpp`).
- **`WebAssembly/`**: WebAssembly 1.0 module (`opossum_copyleft_fnv1a.wat` + `WasmCopyleftBridge.ts`) executing FNV-1a media digests & vector compliance natively inside WASM linear memory.
- **`Python/`**: Offline Python 3 forensics & mounted disc/directory scanner (`opossum_copyleft_enforcement.py`, `test_opossum_python_core.py`).
- **`Rust/`**: Memory-safe `#![no_std]`-compatible Rust crate (`Cargo.toml`, `src/lib.rs`).
- **`CSharp/`**: .NET 8 / Mono / Godot C# / Unity library (`FdfOpossumCopyleftCore.csproj`, `OpossumCopyleftEnforcementEngine.cs`).
- **`Shell_And_Batch/`**: POSIX offline scanner (`verify_offline_media.sh`) and FreeDOS offline batch verifier (`FREEDOS_VERIFY.BAT`).
- **`Makefile`**: Unified offline build and verification runner (`make all`).
