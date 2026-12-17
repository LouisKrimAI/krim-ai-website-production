on run argv
  set inPOSIX to item 1 of argv
  set outPOSIX to item 2 of argv
  tell application "Microsoft PowerPoint"
    with timeout of 900 seconds
      set theName to ""
      repeat with pz in (presentations as list)
        try
          if (full name of pz) contains "imc_" or (full name of pz) contains "krim_imc" then close pz saving no
        end try
      end repeat
      open POSIX file inPOSIX
      set thePres to active presentation
      save thePres in POSIX file outPOSIX as save as PDF
      close thePres saving no
    end timeout
  end tell
  return "ok"
end run
