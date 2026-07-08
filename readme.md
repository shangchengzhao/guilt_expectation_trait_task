# General information
This task is adopted from (Lin et al., 2021) DOI: 10.1038/s41467-021-25500-y
*Author*: Shangcheng Zhao. *Date*: 03/2024

# Self-hosting

Hosted on `yeslab-survey.psych.ucsb.edu` (same server as guilt_expectation_transgression_task).

- Deploy path: `public_html/guilt_expectation_trait_task/`
- Entry: `index.html` (PsychoJS 2021.2.3)
- Data save: `save_data.php` writes CSV to `data/`
- Participant ID: `PROLIFIC_PID` (filename + `participant` column); `ResponseID` in `ResponseID` column
- Post-task redirect: Prolific completion URL

See [TESTING_DATA_SAVING.md](TESTING_DATA_SAVING.md) for deploy and test steps.

## condition
| session_serial | slider_judge_img |
|:----------------:|------------------|
| 0 | critical.png|
| 1 | competent.png|
| 2 | strong.png|
| 3 | youthful.png|

## Important change
- 2026/07/07: Self-hosted on yeslab-survey; PHP data saving; redirect to Prolific after save
- 2026/07/06: all following changes will be made directly on `face_trait_task.js`. The builder is outdated