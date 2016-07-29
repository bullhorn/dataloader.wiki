Example files are provided for the High-Level entities in the `examples` folder. From within the `dataloader` folder, you can execute these commands to upload example entities. These example CSV files use the default required fields for a new self-signup corporation and may not match your particular Bullhorn configuration. To get a template CSV file that shows all of the current fields that are enabled for your particular Bullhorn configuration, use the `template` command outlined in the README. 

####Candidate
```
dataloader load examples/Candidate.csv
```

####ClientContact (a.k.a. Contact)
```
dataloader load examples/ClientContact.csv
```

####ClientCorporation (a.k.a. Company)
```
dataloader load examples/ClientCorporation.csv
```

####JobOrder (a.k.a. Job, JobPosting)
```
dataloader load examples/JobOrder.csv
```

####Lead
```
dataloader load examples/Lead.csv
```

####Opportunity
```
dataloader load examples/Opportunity.csv
```

####Placement
```
dataloader load examples/Placement.csv
```
