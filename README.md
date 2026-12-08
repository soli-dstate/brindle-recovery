# Brindle Recovery

A mod for relay about one small business and the drives that keep it busy.

**Brindle Data Recovery** is a drive recovery lab in Port Baker, in a converted
print works on Marrow Street. **Strata Storage** makes the drives that end up on
its benches. Every piece of the mod is about one of the two, so what you learn
working at the lab helps with the job against it, and the other way round.

Run it with:

```
relay --mod=modding/brindle-recovery
```

Everything in it runs in the sandbox, so it can go on the Workshop, and it shows
how a Workshop mod is written: the desktop game, the phone app and the Casement app
are all in `packages` and draw through their Worker. It needs mod API 14.

## What's in it

| | File | What it is |
|---|---|---|
| A day job | `brindle.rlycareer`, `main.js` | Intake Technician, then Recovery Technician, then Senior Recovery Engineer, on site. Route each intake drive to the bench that can save it, pick donor drives that match a patient, hold or release recovered data, and sort the front desk's mail. Two kinds of ticket are graded by the mod's own checkers (`triage` and `donor` in main.js). |
| A website | `brindledata.com.rlyweb` | The lab's site: services, a price estimator, a tour of the lab, case write-ups, a case tracker, about, careers and contact. |
| A job | `brindle.rlyjob` | On the black board, in three steps: find the lab's imaging bench, work out whose login it is, and read a case number off it. |
| A desktop game | `contig.rlyapp` | Contig, a defragmenting puzzle written by the lab's IT man. Twelve levels, stars and scores, and a `contig` command in the terminal. Install it with talon. |
| A phone app | `bench.rlyappmobile` | Bench, the lab's pocket reference, free on the Plaza: Strata's drives, a symptom guide, a SMART decoder, a donor matcher and an imaging time calculator. |
| A Casement app | `imagestation.rlyappcase` | ImageStation 6.2, the lab's imaging tool, with a sector map and the job log. `imgstat` in a command prompt and `Get-ImageJob` in Stile. Installed on the boxes that ask for it with `cs.packages: imagestation`. |
| Hardware | `parts/storage/strata-*.rlypart` | Five Strata drives: two Bedrock desktop drives, a Vault NAS drive, a Shale SSD and a Flint NVMe drive. |
| The job generator | `jobgen.rlyjob` | A backup host (`@boxkind`), an IT imaging desk running ImageStation (`@casementkind`) and Ferrule, a buyer of drive images (`@fixer`). Needs mod API 11. |
| Tutorials | `brindle.rlylesson` | Gus on Contig and on routing drives. |

`notes/world.md` has the facts the pieces share: staff, prices, the routing table,
Strata's drive families and the donor rules. The game doesn't read it. Change a
fact there first, then in every file that uses it.

## License

The code and the text are under the MIT License (`LICENSE`).
