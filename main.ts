// A chooses the next trial number. B records a light reading for that trial.
// After a reset, choose the next unused number from your paper record.
let trial = 0
let firstReadingMs = -1
datalogger.includeTimestamp(FlashLogTimeStampFormat.None)
datalogger.setColumnTitles("trial", "elapsed_s", "light")

input.onButtonPressed(Button.A, function () {
    trial += 1
    firstReadingMs = -1
    basic.showNumber(trial)
})

input.onButtonPressed(Button.B, function () {
    if (trial === 0) {
        basic.showString("A")
        return
    }
    const now = input.runningTime()
    if (firstReadingMs < 0) {
        firstReadingMs = now
    }
    datalogger.log(
        datalogger.createCV("trial", trial),
        datalogger.createCV("elapsed_s", Math.idiv(now - firstReadingMs, 1000)),
        datalogger.createCV("light", input.lightLevel())
    )
    basic.showIcon(IconNames.Yes)
})
