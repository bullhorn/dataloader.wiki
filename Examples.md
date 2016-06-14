Example files are provided for the High-Level entities in the examples folder. From within the `dataloader` folder, you can execute these commands to upload example entities. To get a template CSV file that shows all of the current fields that are enabled for your particular Bullhorn configuration, use the `template` command outlined in the README. 

*WARNING: These are only intended to show how the DataLoader can be used, and may not work for your particular configuration.*

####Candidate
```
java -jar target/dataloader-{version}.jar Candidate /examples/Candidates.csv
```

####ClientContact (a.k.a. Contact)
```
java -jar target/dataloader-{version}.jar ClientContact /examples/ClientContact.csv
```

####ClientCorporation (a.k.a. Company)
```
java -jar target/dataloader-{version}.jar ClientCorporation /examples/ClientCorporation.csv
```

####JobOrder (a.k.a. Job, JobPosting)
```
java -jar target/dataloader-{version}.jar JobOrder /examples/JobOrder.csv
```

####Lead
```
java -jar target/dataloader-{version}.jar Lead /examples/Lead.csv
```

####Opportunity
```
java -jar target/dataloader-{version}.jar Opportunity /examples/Opportunity.csv
```

####Placement
```
java -jar target/dataloader-{version}.jar Placement /examples/Placement.csv
```
