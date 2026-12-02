# Can a shadow survive two clocks starting at zero?

A micro:bit classroom lab from bulldo.gs. Take one set of light readings in the open and a second in shade. The first sample of **both** trials has elapsed time 0. Which observations belong together?

[Run the shared simulator](https://makecode.microbit.org/_g5r8AV5ds29d) · [Open this project in Microsoft MakeCode](https://makecode.microbit.org/#pub:github:bulldo-gs/microbit-light-trials)

1. Use the simulator or a micro:bit V2. Press **A** once to select trial 1, then press **B** to record a light reading. Wait a few seconds and press **B** again.
2. For trial 2 press **A** once more. Change the simulator’s light control or shade the real board. Press **B** twice, a few seconds apart.
3. In the editor choose **Show data Simulator** to view the simulator log. With a physical board, open **MY_DATA.HTM** from its USB drive and copy the table or download the CSV. Record the board and trial numbers your pair used. If you restart mid-lab, press A until you reach the next unused trial number before pressing B; a reset can preserve old data while resetting the clock and selected number.
4. Compare the readings **within each trial**. Treat light as a relative reading from 0 to 255. Use a separate sheet or distinct board identifier for each pair before combining results.

## Bring the four readings to class

[Download the editable workbook](https://github.com/bulldo-gs/microbit-light-trials/releases/download/v1.0.0/light-trials.xlsx) · [Read the actual simulator CSV](simulator.csv) · [Open the optional Sheets function](LightTrialSummary.gs) · [Get the ten-minute teacher guide](https://bulldo.gs/field-notes/microbit-light-trials-google-sheets/?utm_source=github&utm_medium=repository&utm_campaign=microbit_light_trials)

Import the workbook into Google Sheets. **Readings** contains the simulator’s actual CSV. **Compare** starts with two readings per trial and mean light of 128 and 118. Try clearing **Readings!A4**. Both trials have a zero-second sample; the clock alone gives no evidence about the missing trial. Compare now shows one row to check. Have a partner read the original CSV before restoring trial 2. Ask which two points they would connect on a graph and why.

For additional trial numbers, copy [LightTrialSummary.gs](LightTrialSummary.gs) to **Extensions → Apps Script**, save, and enter `=LIGHT_TRIAL_SUMMARY(Readings!A1:C100)` in A1 of a blank tab. Include the header row, expand the range if needed, and keep one board per sheet. The function counts valid light readings including zero and flags incomplete rows. The downloadable dataset came from the simulator; classroom measurements will vary.

[How the micro:bit Educational Foundation describes data logging and export](https://www.microbit.org/get-started/user-guide/data-logging/).
