#!/bin/bash
# Run from the playbook directory: bash build.sh
set -e
cat _base.html sections/*.html _footer.html > index.html
echo "Built index.html — open it in your browser."
