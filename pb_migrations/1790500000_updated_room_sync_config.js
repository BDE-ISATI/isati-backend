/// <reference path="../pb_data/types.d.ts" />
// - listRooms -> room_sync_config (config singleton de la synchro ICS + statut public)
// - rooms : name requis et unique, checksum caché
migrate((app) => {
  const config = app.findCollectionByNameOrId("pbc_3248520440")

  config.name = "room_sync_config"
  config.listRule = ""
  config.viewRule = ""

  const icsUrl = config.fields.getById("url1788928461")
  icsUrl.name = "ics_url"
  icsUrl.required = true
  icsUrl.hidden = true // contient un jeton : visible uniquement des superusers

  const roomNames = config.fields.getById("json1134313071")
  roomNames.name = "room_names"
  roomNames.required = true

  config.fields.addAt(3, new Field({
    "hidden": false,
    "id": "date1790500001",
    "name": "last_sync_at",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "date"
  }))
  config.fields.addAt(4, new Field({
    "hidden": false,
    "id": "date1790500002",
    "name": "last_success_at",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "date"
  }))
  config.fields.addAt(5, new Field({
    "hidden": false,
    "id": "select1790500003",
    "maxSelect": 1,
    "name": "last_sync_status",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": ["success", "error"]
  }))
  config.fields.addAt(6, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text1790500004",
    "max": 0,
    "min": 0,
    "name": "last_sync_message",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  app.save(config)

  const rooms = app.findCollectionByNameOrId("pbc_3085411453")
  rooms.fields.getById("text1579384326").required = true
  rooms.fields.getById("text3731873690").hidden = true
  rooms.indexes = ["CREATE UNIQUE INDEX `idx_rooms_name` ON `rooms` (`name`)"]

  return app.save(rooms)
}, (app) => {
  const rooms = app.findCollectionByNameOrId("pbc_3085411453")
  rooms.fields.getById("text1579384326").required = false
  rooms.fields.getById("text3731873690").hidden = false
  rooms.indexes = []
  app.save(rooms)

  const config = app.findCollectionByNameOrId("pbc_3248520440")

  config.name = "listRooms"
  config.listRule = null
  config.viewRule = null

  const icsUrl = config.fields.getById("url1788928461")
  icsUrl.name = "url_ics"
  icsUrl.required = false
  icsUrl.hidden = false

  const roomNames = config.fields.getById("json1134313071")
  roomNames.name = "rooms_allowed"
  roomNames.required = false

  config.fields.removeById("date1790500001")
  config.fields.removeById("date1790500002")
  config.fields.removeById("select1790500003")
  config.fields.removeById("text1790500004")

  return app.save(config)
})
