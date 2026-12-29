#!/usr/bin/env bash

set -e

# Run all unittest test files in tests/.
python3 -m unittest discover -s tests -v
