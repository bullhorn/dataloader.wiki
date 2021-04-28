Bullhorn's [Rest API Documentation](http://bullhorn.github.io/rest-api-docs/) lists all possible entities that may be accessed via REST.  Note that these entities may not all be turned on for your Bullhorn configuration. They break down into the following categories:

## Primary Entities
These entities are at the top most level in the application, and each have their own list and search results.
* Candidate
* ClientContact (a.k.a. Contact)
* ClientCorporation (a.k.a. Company)
* JobOrder (a.k.a. Job, JobPosting)
* Lead
* Opportunity
* Placement

## Secondary Entities
These entities reference or are referenced by Primary Entities. For example, a Candidate record can reference a Skill or Country code, or a Note can reference a Candidate.

#### Reference and Modify
These secondary entities can be referenced from other entities, and can themselves be added/updated using DataLoader. If they are referenced from other entity records and do not exist (using the `<EntityName>ExistField`), they will be created first, then referenced.
* Appointment
* AppointmentAttendee
* BillingProfile
* CandidateEducation
* CandidateReference
* CandidateWorkHistory
* GeneralLedgerAccount
* HousingComplex
* InvoiceStatementMessageTemplate
* InvoiceTerm
* JobSubmission
* Location
* Note
* PlacementChangeRequest
* PlacementCommission
* Sendout
* Task
* Tearsheet

#### Reference-Only
These secondary entities can be referenced from other entities, but they cannot be created or modified directly using REST, which means that they cannot be given as the entity to be added/updated on the command line, and they must exist in the system before being referenced from another entity record.
* BusinessSector
* Category
* Certification
* CorporationDepartment
* CorporateUser
* Country
* Skill
* Specialty
* State

## Custom Objects
These entities must be configured in Bullhorn Admin in order to be available via REST. The names of the Custom Objects follows the pattern: `<EntityName>CustomObjectInstance<#>`. There are ten available Custom Objects for each supported entity. Here are the available entity names:
* ClientCorporationCustomObjectInstance1 ... ClientCorporationCustomObjectInstance10
* JobOrderCustomObjectInstance1 ... JobOrderCustomObjectInstance10
* OpportunityCustomObjectInstance1 ... OpportunityCustomObjectInstance10
* PersonCustomObjectInstance1 ... PersonCustomObjectInstance10
* PlacementCustomObjectInstance1 ... PlacementCustomObjectInstance10

## Deletable Entities
Entities in Bullhorn can be either hard deleted (removed from the database completely) or soft deleted (the `isDeleted` field is set to `true`). The delete command is the same in DataLoader for all entities. All other entities not in one of these lists is not deletable via REST, and will return an error when attempting to delete in DataLoader.

### Hard Deletable Entities
* AppointmentAttendee
* Placement
* PlacementCommission
* Sendout
* Custom Objects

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
