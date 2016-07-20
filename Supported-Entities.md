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
These entities reference or are referenced by High-Level Entities. For example, a Candidate record can reference a Skill or Country code, or a Note can reference a Candidate.

#### Reference and Modify
These supporting entities can be referenced from other entities, and can themselves be added/updated using DataLoader. If they are referenced from other entity records and do not exist (using the `<EntityName>ExistField`), they will be created first, then referenced.
* Appointment
* AppointmentAttendee
* CandidateCertification
* CandidateEducation
* CandidateReference
* CandidateSource
* CandidateWorkHistory
* Certification
* HousingComplex
* JobSubmission
* Note
* NoteEntity
* PlacementCommission
* Sendout
* Task
* Tearsheet
* TearsheetRecipient

#### Reference-Only
These supporting entities can be referenced from other entities, but they cannot be created or modified directly using REST, which means that they cannot be given as the entity to be added/updated on the command line, and they must exist in the system before being referenced from another entity record.
* BusinessSector
* Category
* CorporationDepartment
* CorporateUser
* Country
* CustomAction
* JobBoardPost
* JobSubmissionHistory
* LeadHistory
* OpportunityHistory
* PlacementChangeRequest
* Skill
* Specialty
* State
* TimeUnit

## Deletable Entities
Entities in Bullhorn can be either hard deleted (removed from the database completely) or soft deleted (the `isDeleted` field is set to `true`). The delete command is the same in DataLoader for all entities. All other entities not in one of these lists is not deletable via REST, and will return an error when attempting to delete in DataLoader.

### Hard Deletable Entities
* AppointmentAttendee
* CandidateCertification
* CandidateSource
* NoteEntity
* Placement
* PlacementCommission
* Sendout
* TearsheetRecipient

### Soft Deletable Entities
* Appointment
* Candidate
* CandidateEducation
* CandidateReference
* CandidateWorkHistory
* ClientContact
* HousingComplex
* JobOrder
* JobSubmission
* Lead
* Note
* Opportunity
* Task
* Tearsheet
