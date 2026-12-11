// plasma desktop script - run via org.kde.PlasmaShell.evaluateScript.
// replaces every panel with two top panels sized to their content,
// one in each corner. apps keep their own menu bars.
panels().forEach(p => p.remove());

function topPanel(alignment) {
  const panel = new Panel;
  panel.location = "top";
  panel.height = 46;
  panel.floating = false;
  panel.alignment = alignment;
  panel.lengthMode = "fit";
  panel.hiding = "none";
  return panel;
}

// desktops on the left
topPanel("left").addWidget("org.kde.plasma.pager");

// tray, the fullscreen app launcher and clock on the right
const right = topPanel("right");
right.addWidget("org.kde.plasma.systemtray");
right.addWidget("org.kde.plasma.kickerdash").globalShortcut = "Meta+D";
const clock = right.addWidget("org.kde.plasma.digitalclock");
clock.currentConfigGroup = ["Appearance"];
clock.writeConfig("autoFontAndSize", false);
clock.writeConfig("fontFamily", "Kumbh Sans");
clock.writeConfig("fontSize", 12);
clock.writeConfig("fontWeight", 400);
clock.writeConfig("fontStyleName", "Regular");
clock.writeConfig("dateDisplayFormat", "BesideTime");
clock.writeConfig("dateFormat", "longDate");
