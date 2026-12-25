# thelematime-termux

A small helper for Termux neofetch on Android. It shows the Sun and Moon signs and the Thelemic year, using [thelematime](https://github.com/sacha-builds/thelematime) by Sacha M.

```text
Sun 24 Sag : Moon 14 Pis
Vxii A.L.
```

## Prerequisites

Termux is the app where the commands run. Install it from [F-Droid](https://f-droid.org/packages/com.termux/) or [GitHub](https://github.com/termux/termux-app/releases). Do not install it from the Google Play Store. That version is old and no longer updated. Pick updates from F-Droid or GitHub, and do not mix them. If you install from one, keep updating from that one.

Node.js runs the script. Install it inside Termux:

```sh
pkg install nodejs
```

## 1. Install Node.js and thelematime

Open Termux and run:

```sh
pkg install nodejs
cd ~
npm install thelematime
```

## 2. Put the script in your home folder

Put `thelema-date.mjs` in `~` (your home folder). The script lives in `~`, and the neofetch config reads it from there.

Test it:

```sh
node ~/thelema-date.mjs
node ~/thelema-date.mjs year
```

## 3. Add the getter functions

Open the neofetch config:

```sh
nano ~/.config/neofetch/config.conf
```

Go to the end of the file and add:

```sh
get_thelema_date() { thelema_date=$(node ~/thelema-date.mjs); }
get_thelema_year() { thelema_year=$(node ~/thelema-date.mjs year); }
```

A getter must set a variable. Do not make the getter print. The line `info "Label" var` runs `get_var` and reads `$var`.

## 4. Add the two lines to print_info()

In the same file, find `print_info()`. Find the GitHub lines (they may start with `#`). Add these two lines after them:

```sh
info "Thelema" thelema_date
info "Anno" thelema_year
```

Save and close nano: press Ctrl+O, then Enter, then Ctrl+X.

## Note for phone screens

On a phone screen, the label column is about 33 characters wide. Long lines wrap to the left edge.

## Credit and license

Sun, Moon and year data come from [thelematime](https://github.com/sacha-builds/thelematime) by Sacha M. MIT License. See [LICENSE](LICENSE).
