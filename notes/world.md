# The Brindle Recovery world

The facts every piece of this mod shares. The site, the phone app, the Casement app,
the parts, the career and the job all draw on this, so a number or a name changed in
one place gets changed here first. Nothing in this file is read by the game.

## Brindle Data Recovery

- A drive recovery lab. Domain `brindledata.com`. Founded 2009 by Odette Brindle, in a
  converted print works: Unit 4, Hollis Yard, 22 Marrow Street, Port Baker.
- Phone 555-0148. Front desk mail `intake@brindledata.com`. Staff mail is
  `first.last@brindledata.com`.
- Hours: Monday to Friday 8:00 to 18:00, Saturday 9:00 to 13:00. Emergency line is
  answered around the clock.
- Slogan: "Nothing is gone until we say so."
- Colors: ink navy `#14213d`, brass `#c8963e`, paper `#f4efe6`, oxide red `#a63d2f`.

### Staff

| Name | Role | Notes |
|---|---|---|
| Odette Brindle | Founder, Lab Director | Started with one bench and a borrowed microscope. Dry, exact, signs every report herself |
| Tomasz Wierzbicki | Head of Lab, Senior Recovery Engineer | Clean room. Head swaps, platter work. Has a jar of dead heads on his bench |
| Ines Calloway | Intake Lead | Front desk and the courier desk. Knows every case number by heart |
| Marcus Oyelaran | Recovery Technician, flash and SSD | Solder work, chip-off, the SSD bench |
| Hana Kobayashi | Recovery Technician, RAID and NAS | Rebuilds arrays from whatever's left |
| Rafe Dunmore | IT and Imaging Systems | Runs the ImageStation machines and the network. Writes Contig in his spare time |

### Cases

- A case number is `BDR-<yy><mm>-<nnnn>`, like `BDR-2608-0417`.
- Every drive is evaluated for free. The quote comes after evaluation; no data, no fee.
- Service levels: **Standard** 5 to 9 business days (x1.0), **Priority** 2 to 4
  business days (x1.35), **Emergency** 24 to 48 hours, the clean room opened on call
  (x1.8).
- Prices (Standard):
  - Logical (deleted, formatted, corrupted file system): $300 to $700
  - Firmware (drive detected wrong, busy, 0 bytes): $450 to $900
  - Electronics (PCB swap and ROM transfer): $400 to $800
  - Heads or motor (clean room): $900 to $1,900, plus a donor drive at cost
  - Flash and SSD: $500 to $1,500
  - RAID and NAS: from $1,200, plus $250 for each drive in the array
- Case statuses, in order: `Received`, `In evaluation`, `Quote sent`, `Awaiting donor`,
  `Imaging`, `Recovering`, `Quality check`, `Ready for return`, `Returned`.

### Triage routes

What a symptom means, and where the drive goes. The career's triage tickets, the
site's services page and the phone app's symptom guide all use this table.

| Route | Symptom the customer describes | Bench |
|---|---|---|
| `logical` | Spins up and is detected at its full size; files deleted, drive formatted, "asks to be formatted", folders empty | Imaging bench, then software |
| `firmware` | Detected under the wrong name (`BEDROCK SAFE MODE`), as 0 bytes or a few MB, or hangs the computer when plugged in; spins normally and quietly | Terminal bench (firmware) |
| `pcb` | Completely dead: doesn't spin, no sound at all, often after a power surge or the wrong power adapter; sometimes a burnt smell | Electronics bench: PCB swap with ROM transfer |
| `heads` | Clicks, clunks or ticks repeatedly; spins up and down; dropped while running | Clean room: head stack swap from a donor |
| `motor` | Hums or beeps but doesn't spin (stuck spindle or stiction); dropped while off | Clean room: platter transplant or stiction release |
| `flash` | An SSD, memory card or flash drive that's not detected, read-only, or shows as `SHALE-RO 2MB` | SSD bench: firmware or chip-off |
| `raid` | A NAS or array that's degraded, offline, or "needs to be initialized"; two or more drives out | RAID bench: image each member, rebuild offline |

Water, fire or a drive that was opened goes to the clean room first, whatever else.

## Strata Storage

The drive maker whose drives keep Brindle busy. Headquarters in Corlane.
Slogan: "Built to hold."

### Families

| Family | Kind | Models | Notes |
|---|---|---|---|
| Bedrock | 3.5" desktop hard drive, 7200 rpm | BR2000 (2 TB, 2 heads), BR4000 (4 TB, 4 heads), BR8000 (8 TB, 8 heads) | The BR4000 made in 2024 at site TAV has a weak head stack. Firmware SF14 can lock busy and come up as `BEDROCK SAFE MODE` |
| Vault | 3.5" NAS hard drive, 5400 class, CMR, rated 24/7 | VN4000 (4 TB), VN8000 (8 TB), VN12000 (12 TB) | Sold in pairs and fours for home NAS boxes; when one dies, the second often follows during the rebuild |
| Cobble | 2.5" portable USB drive | CB1000 (1 TB), CB2000 (2 TB) | The USB bridge board encrypts the disk with a key kept on the board. A dead board means the original board has to be repaired, not swapped |
| Shale | 2.5" SATA SSD | SH500 (500 GB), SH1000 (1 TB) | Controller firmware SR3 can fail into a read-only state that reports `SHALE-RO 2MB` |
| Flint | M.2 NVMe SSD | FL1000 (1 TB), FL2000 (2 TB) | Fast, hot, no known failure pattern; chip-off only on the 1 TB |

### A drive's label

Every Strata hard drive label carries:

- **Model** (`BR4000`)
- **Firmware** (`BR40.SF14`): the family code, then the firmware version
- **PCB** (`100-724-03 REV B`)
- **Site** (`TAV`, `SER` or `OKA`): the factory
- **Date** (`2424`): year and week, `yyww`
- **Serial** (`ZB41K7Q2`)

### Donor rules

What a donor drive has to match to give its parts. Brindle's phone app checks
these, and the career's donor tickets turn on them.

- **Heads** (clean room): the same model, the same firmware family (the part before
  the dot), the same site, and a date within 12 weeks of the patient's.
- **PCB** (electronics): the same model and the same PCB number and revision. The
  ROM chip always moves from the patient's own board to the donor board, because it
  holds that drive's adaptives. Never on a Cobble: its board holds the key.
- **Motor or platters**: the same model and the same site.

## ImageStation

Brindle's imaging tool, on Casement machines in the lab (`IS-BENCH01`, `IS-BENCH02`).
Made by the lab's own Rafe Dunmore. Version 6.2.

- Job files are `C:\ImageStation\Jobs\<case>.isj`, a plain INI-like file:

  ```
  [job]
  case=BDR-2608-0417
  customer=Harwick Family Trust
  model=BR4000
  serial=ZB41K7Q2
  sectors=7814037168
  heads=0,1,2,3
  skip=2,3
  passes=3
  status=Imaging
  read=6120344064
  bad=1866
  started=2026-08-24 09:14
  tech=hana.kobayashi
  note=heads 2 and 3 weak, imaging 0 and 1 first
  ```

  `sectors` is the drive's size in 512-byte sectors, `read` is how many have been
  read, `bad` is the count of unreadable ones, `heads` the heads in the drive and
  `skip` the ones left out of this pass.
- Logs are `C:\ImageStation\Logs\<case>.log`, one line each:
  `2026-08-24 09:14:02  pass 1  head 0  LBA 0-1953509291  ok`.
- The program and its settings are in `C:\Program Files\ImageStation`
  (`imagestation.ini`: `jobs=C:\ImageStation\Jobs`, `share=\\IS-NAS01\evidence`).
  The jobs and logs are each bench's own, so the box's spec puts them there, not the
  package.

## Contig

A defragmentation puzzle Rafe Dunmore wrote and the lab plays at lunch. A disk is a
row of blocks; files are colors, each split into pieces. Move blocks to make every
file one run, in as few moves and as little head travel as possible. Bad sectors
can't be written. Scores are kept per level.
