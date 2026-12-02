import Clutter from 'gi://Clutter'
import St from 'gi://St'

export default class Indicator {
  constructor (mixerControl, isInputIndicator, extensionName, panelIndicator) {
    this._mixerControl = mixerControl
    this._isInputIndicator = isInputIndicator
    this._panelIndicator = panelIndicator

    this._audioStream = null

    this._volumeLabel = new St.Label({
      accessible_name: `${extensionName} ${isInputIndicator ? 'input' : 'output'} volume`,
      text: '0%',
      y_expand: true,
      y_align: Clutter.ActorAlign.CENTER
    })

    this._panelIndicator.add_child(this._volumeLabel)

    this._mixerControl.connectObject(
      'state-changed', () => this._watchStream(),
      this
    )

    this._mixerControl.connectObject(
      isInputIndicator ? 'default-source-changed' : 'default-sink-changed',
      () => this._watchStream(),
      this
    )
  }

  destroy () {
    this._mixerControl.disconnectObject(this)
    this._mixerControl = null

    this._audioStream?.disconnectObject(this)
    this._audioStream = null

    this._volumeLabel.destroy()
    this._volumeLabel = null

    this._panelIndicator = null
  }

  _watchStream () {
    this._audioStream?.disconnectObject(this)

    this._audioStream = this._isInputIndicator
      ? this._mixerControl.get_default_source()
      : this._mixerControl.get_default_sink()

    this._audioStream?.connectObject(
      'notify::volume', () => this._updateVolumeLabel(),
      'notify::is-muted', () => this._updateVolumeLabel(),
      this
    )

    this._updateVolumeLabel()
  }

  _updateVolumeLabel () {
    if (!this._audioStream || this._audioStream.is_muted) {
      this._volumeLabel.text = '0%'

      return
    }

    const percent = Math.round(this._audioStream.volume / this._mixerControl.get_vol_max_norm() * 100)

    this._volumeLabel.text = `${Math.max(0, Math.min(100, percent))}%`
  }
}
