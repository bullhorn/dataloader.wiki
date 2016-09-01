###Input Errors

##### java.lang.NumberFormatException: For input string: "..."
> This is most likely due to the attempt to parse integer values from a field in the CSV file that has multiple values, such as: `"1,2,3,4"`. Check your `dataloader.properties` file: `listDelimiter` property. This property should match whatever delimiter is used in your CSV file.

###Load Errors

##### **ERROR: com.bullhornsdk.data.exception.RestApiException: Row 1: To-One Association field: 'category.id' does not exist on OneToMany**
>This is most likely due to the field being READ-ONLY. Remove the field(column) and repeat the load. If the data is required for that record, there are two solutions. The first is to manually input the data into the CRM. The second is to use the proper entity to load that specific data using DataLoader.

###Load Attachment Errors

###Delete Errors

###Delete Attachment Errors

###Output Errors
