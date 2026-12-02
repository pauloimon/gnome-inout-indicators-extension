# gnome-inout-indicator-extension

Show input and output level indicators on the GNOME panel.

## Packing the extension

```sh
gnome-extensions pack --out-dir=./dst --extra-source=indicator.js --force ./src
```

## Install the extension

```sh
gnome-extensions install --force ./dst/inout-indicator@pauloimon.shell-extension.zip
```

## Testing the extension

You may need [`mutter-devkit`](https://gjs.guide/extensions/development/creating.html#wayland-sessions) installed on your system.

```sh
dbus-run-session gnome-shell --devkit --wayland
```
