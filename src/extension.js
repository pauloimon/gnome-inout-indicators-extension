import Gvc from 'gi://Gvc'

import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js'
import * as Main from 'resource:///org/gnome/shell/ui/main.js'
import Indicator from './indicator.js'

export default class extends Extension {
  _mixerControl
  _inputIndicator
  _outputIndicator

  enable () {
    this._mixerControl = new Gvc.MixerControl({ name: this.uuid })

    this._inputIndicator = new Indicator(
      this._mixerControl,
      true,
      this.metadata.name,
      Main.panel.statusArea.quickSettings._volumeInput
    )

    this._outputIndicator = new Indicator(
      this._mixerControl,
      false,
      this.metadata.name,
      Main.panel.statusArea.quickSettings._volumeOutput
    )

    this._mixerControl.open()
  }

  disable () {
    this._inputIndicator?.destroy()
    this._inputIndicator = null

    this._outputIndicator?.destroy()
    this._outputIndicator = null

    this._mixerControl?.close()
    this._mixerControl = null
  }
}
