import Clutter from "gi://Clutter";
import St from "gi://St";

import { Extension } from "resource:///org/gnome/shell/extensions/extension.js";
import * as Main from "resource:///org/gnome/shell/ui/main.js";
import MainLoop from "resource:///org/gnome/shell/mainLoop.js";

export default class TurtleWidgetsExtension extends Extension {

  setButtonText(){
    counter++;
    this._panelButtonText.set_text(`Extension is working now: ${new Date().toLocaleTimeString()} - ${counter}`);
    return True;
  }
    
  enable() {
    this._panelButton = new St.Button({
      style_class: "panel-button",
      reactive: true,
      can_focus: true,
      track_hover: true,
    });

    this._panelButtonText = new St.Label({
      style_class: "panel-button-text",
      text: "Extension is working now",
      y_align: Clutter.ActorAlign.CENTER,
    });

    this._panelButton.set_child(this._panelButtonText);
    Main.panel._rightBox.insert_child_at_index(this._panelButton, 1);

    timeout = MainLoop.timeout_add(1000,setButtonText.bind(this));
  }

  disable() {
    MainLoop.source_remove(timeout);

    if (this._panelButton) {
      this._panelButton.get_parent()?.remove_child(this._panelButton);
      this._panelButton.destroy();
      this._panelButton = null;
    }

    this._panelButtonText = null;
  }
}
