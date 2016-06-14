## Examples
Example files are provided for the High-Level entities in the examples folder. From within the `dataloader` folder, you can execute these commands to upload example entities. To get a template CSV file that shows all of the current fields that are enabled for your particular Bullhorn configuration, use the template command outlined in the README. 

WARNING: These are only intended to show how the DataLoader can be used, and may not work for your particular configuration.

Candidate
```
java -jar target/dataloader.jar Candidate /examples/Candidates.csv
```

ClientContact (a.k.a. Contact)

ClientCorporation (a.k.a. Company)

JobOrder (a.k.a. Job, JobPosting)

Lead

Opportunity

Placement

