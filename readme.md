# gnome-inout-indicators-extension

Show input and output level indicators in the GNOME status area.

![Screenshot](screenshot.jpg)

[![Get it on GNOME Extensions](get-it-on-gnome-extensions.png)](https://extensions.gnome.org/extension/12143/inout-indicators)

## Packing the extension

```sh
gnome-extensions pack --out-dir=./dst --extra-source=indicator.js --force ./src
```

## Install the extension

```sh
gnome-extensions install --force ./dst/inout-indicators@pauloimon.shell-extension.zip
```

## Testing the extension

You may need [`mutter-devkit`](https://gjs.guide/extensions/development/creating.html#wayland-sessions) installed on your system.

```sh
dbus-run-session gnome-shell --devkit --wayland
```
