# activity routes

**/activity/activity/:activityId**  
GET `GetActivity`

**/activity/activity/:activityId/save**  
DELETE `UnsaveActivity`  
POST `SaveActivity`

**/activity/activity/saved**  
GET `ListSavedActivities`

**/activity/postal-code/:countryId/:postalCode**  
GET `CheckPostalCode`

**/activity/search**  
GET `ActivitySuggestions`  
POST `ActivitySearch`
