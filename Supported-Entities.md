Bullhorn's [Rest API Documentation](http://developer.bullhorn.com/sites/default/files/BullhornRESTAPI_0.pdf) lists all possible entities that may be accessed via REST.  Note that these entities may not all be turned on for your Bullhorn configuration. They break down into the following categories:

## High-Level Entities
These entities are at the top most level in the application, and each have their own list and search results.
* Candidate
* ClientContact (a.k.a. Contact)
* ClientCorporation (a.k.a. Company)
* JobOrder (a.k.a. Job, JobPosting)
* Lead
* Opportunity
* Placement

## Supporting Entities
These entities are typically referenced by the High-Level Entities

#### Reference-Only
These supporting entities can be referenced from other entities, but they cannot be created or modified directly using REST, which means that they cannot be given as the entity to be added/updated on the command line.
* BusinessSector

#### Reference and Modify
These supporting entities can not only be referenced from other entities, but can themselves be added/updated using DataLoader.
* Appointment
* AppointmentAttendee
* CandidateCertification
* CandidateEducation
* CandidateReference
* CandidateWorkHistory
* Category
* Certification
* CorporationDepartment
* CorporateUser
* Country
* CustomAction
* HousingComplex
* JobBoardPost
* JobSubmission
* JobSubmissionHistory
* LeadHistory
* Note
* NoteEntity
* OpportunityHistory
* PlacementChangeRequest
* PlacementCommission
* Sendout
* Skill
* Specialty
* State
* Task
* Tearsheet
* TearsheetRecipient
* TimeUnit
