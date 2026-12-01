# Sensitivity of simplified lift-to-drag model

**Status: AI-assisted preliminary benchmark, not completed or mentor-reviewed research.**

## Method and limitations
Sweep angle, speed and density using the website's existing empirical coefficient model. Test whether predicted lift-to-drag is independent of speed and density and compare the modeled pre-stall optimum with CL=sqrt(cd0/k). The post-stall model is heuristic; no CFD, wind-tunnel measurements, Reynolds effects or airfoil geometry comparison. Verify against analytical formulas and discuss model limitations.

## Reproduce
Run `node research/study.cjs` from the repository root. The script uses the existing HTML model and writes `research/results.csv`.

## Next steps
Run and inspect the script; independently check the calculations, plot the data, explain findings and revise the method. Record any instructor feedback accurately. The protocol and starter code were generated with ChatGPT assistance; the repository owner has not yet independently completed or validated this investigation. No results, authorship of completed research, or mentor endorsement are asserted.
