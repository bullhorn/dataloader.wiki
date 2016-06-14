#####Q: DataLoader loads up slowly before performing an action - how can I improve the performance?
> A: Upon load, the DataLoader pulls down all of the existing data for entities listed in the `frontLoadedEntities=BusinessSector,Skill,Category` property.  These need to be available for reference in memory before uploading data that uses them. If you are sure that you will not be using these, you can set the field to empty and save that step: `frontLoadedEntities=`.

#####Q: How do I reference external IDs?
> A:

#####Q: How do I upload custom objects?
> A:

