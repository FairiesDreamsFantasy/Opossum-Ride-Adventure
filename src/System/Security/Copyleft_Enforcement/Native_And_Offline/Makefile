# SPDX-License-Identifier: GPL-3.0-or-later
# Build & Verify Multi-Language Copyleft Enforcement Offline Core (Opossum Ride Adventure)

CC ?= gcc
CXX ?= g++
PYTHON ?= python3
CFLAGS := -std=c99 -O2 -Wall -Wextra -Werror
CXXFLAGS := -std=c++17 -O2 -Wall -Wextra -Werror

.PHONY: all test-c test-cpp test-python test-shell clean

all: test-c test-cpp test-python test-shell

test-c:
	$(CC) $(CFLAGS) C/opossum_copyleft_core.c C/test_opossum_c_core.c -o /tmp/fdf_opossum_test_c
	/tmp/fdf_opossum_test_c
	rm -f /tmp/fdf_opossum_test_c

test-cpp:
	$(CXX) $(CXXFLAGS) Cpp/OpossumCopyleftEngine.cpp Cpp/test_opossum_cpp_engine.cpp -o /tmp/fdf_opossum_test_cpp
	/tmp/fdf_opossum_test_cpp
	rm -f /tmp/fdf_opossum_test_cpp

test-python:
	$(PYTHON) Python/test_opossum_python_core.py

test-shell:
	sh Shell_And_Batch/verify_offline_media.sh Shell_And_Batch --oem-skipped

clean:
	rm -f /tmp/fdf_opossum_test_c /tmp/fdf_opossum_test_cpp
