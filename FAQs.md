#####Q: DataLoader loads up slowly before performing an action - how can I improve the performance?
> A: Upon load, the DataLoader pulls down all of the existing data for entities listed in the `frontLoadedEntities=BusinessSector,Skill,Category` property.  These need to be available for reference in memory before uploading data that uses them. If you are sure that you will not be using these, you can set the field to empty and save that step: `frontLoadedEntities=`.

#####Q: How do I reference external IDs?
> A: An External ID, such as the ID for a record coming from a third party application is helpful to have as a primary key when uploading. If multiple rounds of uploading are performed, this ID can be used as the ExistField in order to ensure that data is uploaded from a third party database properly, and there are no multiple records created. To accomplish this, you can utilize a custom field on an entity.  
> 
> 1. Using Field Maps, rename a custom field such as `customInt1` to be `externalSystemID`
> 2. You can optionally hide this field using View Layout to keep the user from seeing the value
> 3. Adjust the `dataloader.properties` file to set `<entity>ExistField=externalSystemID`
> 4. Make sure the CSV file you use includes the externalSystemID column
> 
> Uploading should now use the externalSystemID as the unique identifier for each record.

#####Q: How do I upload custom objects?
> A: Custom Objects are supported via REST as one-to-many relationships on the Entity that they are configured for. The full documentation is available [here](http://developer.bullhorn.com/articles/customobjects)
