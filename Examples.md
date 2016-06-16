Example files are provided for the High-Level entities in the `examples` folder. From within the `dataloader` folder, you can execute these commands to upload example entities. These example CSV files use the default required fields for a new self-signup corporation and may not match your particular Bullhorn configuration. To get a template CSV file that shows all of the current fields that are enabled for your particular Bullhorn configuration, use the `template` command outlined in the README. 

####Candidate
```
java -Dpropertyfile=dataloader.properties -jar target/dataloader-{version}.jar Candidate /examples/Candidate.csv
```

####ClientContact (a.k.a. Contact)
```
java -Dpropertyfile=dataloader.properties -jar target/dataloader-{version}.jar ClientContact /examples/ClientContact.csv
```

####ClientCorporation (a.k.a. Company)
```
java -Dpropertyfile=dataloader.properties -jar target/dataloader-{version}.jar ClientCorporation /examples/ClientCorporation.csv
```

####JobOrder (a.k.a. Job, JobPosting)
```
java -Dpropertyfile=dataloader.properties -jar target/dataloader-{version}.jar JobOrder /examples/JobOrder.csv
```

####Lead
```
java -Dpropertyfile=dataloader.properties -jar target/dataloader-{version}.jar Lead /examples/Lead.csv
```

####Opportunity
```
java -Dpropertyfile=dataloader.properties -jar target/dataloader-{version}.jar Opportunity /examples/Opportunity.csv
```

####Placement
```
java -Dpropertyfile=dataloader.properties -jar target/dataloader-{version}.jar Placement /examples/Placement.csv
```
