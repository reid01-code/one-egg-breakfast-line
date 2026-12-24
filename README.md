# One Egg, One Seriously Upgraded Breakfast

One plain-text line under 180 characters, no URLs or hashtags, upgrading one egg with one smart addition. The program validates the line (single line, plain ASCII, required beats in order, length limit where the brief sets one), writes it to `entry.txt`, reads it back, and prints it. Output is identical on every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This prints the line to stdout and writes the same line to `./out/entry.txt`.
