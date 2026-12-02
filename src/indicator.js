import Clutter from 'gi://Clutter'
import St from 'gi://St'

export default class Indicator {
  constructor (mixerControl, isInputIndicator) {
    this._mixerControl = mixerControl
    this._isInputIndicator = isInputIndicator

    this._audioStream = null

    this._panelButton = new St.Button({
      can_focus: false,
      reactive: false,
      style_class: 'panel-button'
    })

    this._volumeLabel = new St.Label({
      text: '0 %',
      y_align: Clutter.ActorAlign.CENTER
    })

    this._panelButton.set_child(this._volumeLabel)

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

  get panelButton () {
    return this._panelButton
  }

  destroy () {
    this._mixerControl.disconnectObject(this)
    this._mixerControl = null

    this._audioStream?.disconnectObject(this)
    this._audioStream = null

    this._panelButton.destroy()
    this._panelButton = null

    this._volumeLabel = null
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
      this._volumeLabel.text = '0 %'

      return
    }

    const percent = Math.round(this._audioStream.volume / this._mixerControl.get_vol_max_norm() * 100)

    this._volumeLabel.text = `${Math.max(0, Math.min(100, percent))} %`
  }
}
