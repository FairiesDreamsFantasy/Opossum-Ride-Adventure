# SPDX-License-Identifier: GPL-3.0-or-later
#
# Opossum Ride Adventure — Native Linux C/C++ Host Build System
# Compiles the authentic 64-bit C Compute Engine (public/Assets/C/index.c)
# and the C++17 Linux Host Binary (linux/src/ora_linux_launcher.cpp) into a
# portable ELF executable for both x86_64 and Raspberry Pi ARM64 (aarch64).

ARCH ?= x86_64
BUILD_DIR ?= build

ifeq ($(ARCH),arm64)
  CC  ?= aarch64-linux-gnu-gcc
  CXX ?= aarch64-linux-gnu-g++
  TARGET := $(BUILD_DIR)/opossum-ride-adventure-arm64
else ifeq ($(ARCH),aarch64)
  CC  ?= aarch64-linux-gnu-gcc
  CXX ?= aarch64-linux-gnu-g++
  TARGET := $(BUILD_DIR)/opossum-ride-adventure-arm64
else
  CC  ?= gcc
  CXX ?= g++
  TARGET := $(BUILD_DIR)/opossum-ride-adventure-x86_64
endif

CFLAGS   := -std=c11 -O2 -Wall -Wextra -fPIC -fno-omit-frame-pointer
CXXFLAGS := -std=c++17 -O2 -Wall -Wextra -Werror -pthread -I../dos/src -Isrc
LDFLAGS  := -static-libstdc++ -static-libgcc -pthread -lm -ldl

C_COMPUTE_SRC := ../public/Assets/C/index.c
CPP_HOST_SRC  := src/ora_linux_launcher.cpp
C_COMPUTE_OBJ := $(BUILD_DIR)/ora_compute_$(ARCH).o

.PHONY: all verify clean

all: $(TARGET)

$(BUILD_DIR):
	mkdir -p $(BUILD_DIR)

$(C_COMPUTE_OBJ): $(C_COMPUTE_SRC) | $(BUILD_DIR)
	$(CC) $(CFLAGS) -c $(C_COMPUTE_SRC) -o $(C_COMPUTE_OBJ)

$(TARGET): $(C_COMPUTE_OBJ) $(CPP_HOST_SRC) src/ora_hardware_guard.h src/ora_speech_bridge.h ../dos/src/ora_data.h | $(BUILD_DIR)
	$(CXX) $(CXXFLAGS) $(CPP_HOST_SRC) $(C_COMPUTE_OBJ) -o $(TARGET) $(LDFLAGS)
	chmod 0755 $(TARGET)

verify: $(TARGET)
	./$(TARGET) --verify --payload-dir ../dist-offline

clean:
	rm -rf $(BUILD_DIR)
