/// <reference path="../pb_data/types.d.ts" />

routerAdd("POST", "/api/isati/sync-rooms", (e) => {

  const { syncAllRooms } = require(`${__hooks}/utils/rooms.js`)
  const result = syncAllRooms()

  return e.json(result.status === "success" ? 200 : 500, result)

}, $apis.requireSuperuserAuth())

// room_sync_config est un singleton : un seul enregistrement de config.
onRecordCreate((e) => {
  if (e.app.countRecords("room_sync_config") > 0) {
    throw new BadRequestError("room_sync_config ne peut contenir qu'un seul enregistrement : modifie l'existant.")
  }
  e.next()
}, "room_sync_config")
