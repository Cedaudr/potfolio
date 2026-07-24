export const manifest = {
  screens: {
    scr_y6nvi0: { name: "Home", route: "/#home", position: { "x": 0, "y": 0 }, isDefaultRow: true },
    scr_p0ftog: { name: "About", route: "/#about", position: { "x": 160, "y": 1820 } },
    scr_dwx4l2: { name: "Skills", route: "/#skills", position: { "x": 1560, "y": 1820 } },
    scr_gkuo3v: { name: "Projects", route: "/#projects", position: { "x": 160, "y": 3800 } },
    scr_s5s1uz: { name: "Experience", route: "/#experience", position: { "x": 2960, "y": 1820 } },
    scr_az70gl: { name: "FAQ", route: "/#faq", position: { "x": 160, "y": 5780 } },
    scr_42y6h3: { name: "Contact", route: "/#contact", position: { "x": 1560, "y": 5780 } }
  },
  sections: {
    sec_rafygl: { name: "Professional Profile", x: 0, y: 1600, width: 4320, height: 1180 },
    sec_mbms5l: { name: "Portfolio", x: 0, y: 3580, width: 1520, height: 1180 },
    sec_y6d1kn: { name: "Support & Contact", x: 0, y: 5560, width: 2920, height: 1180 }
  },
  layers: [
  { kind: "screen", id: "scr_y6nvi0" },
  { kind: "section", id: "sec_rafygl", children: [
    { kind: "screen", id: "scr_p0ftog" },
    { kind: "screen", id: "scr_dwx4l2" },
    { kind: "screen", id: "scr_s5s1uz" }]
  },
  { kind: "section", id: "sec_mbms5l", children: [
    { kind: "screen", id: "scr_gkuo3v" }]
  },
  { kind: "section", id: "sec_y6d1kn", children: [
    { kind: "screen", id: "scr_az70gl" },
    { kind: "screen", id: "scr_42y6h3" }]
  }]

};