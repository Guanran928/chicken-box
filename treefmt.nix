{
  projectRootFile = "flake.nix";

  programs = {
    deadnix.enable = true;
    gofmt.enable = true;
    nixfmt.enable = true;
    prettier.enable = true;
    rustfmt.enable = true;
    statix.enable = true;
  };

  settings.formatter.prettier.excludes = [
    "pnpm-lock.yaml"
  ];
}
