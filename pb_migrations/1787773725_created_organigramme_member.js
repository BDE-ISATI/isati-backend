/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  // La collection a pu être créée par l'ancienne migration
  // 1788518622_created_organigramme_member.js (historique de main) :
  // dans ce cas on ne la recrée pas.
  try {
    app.findCollectionByNameOrId("pbc_413403532")
    return
  } catch (_) {
    // absente : on la crée ci-dessous
  }

  const collection = new Collection({
    "createRule": null,
    "deleteRule": null,
    "fields": [
      {
        "autogeneratePattern": "[a-z0-9]{15}",
        "help": "",
        "hidden": false,
        "id": "text3208210256",
        "max": 15,
        "min": 15,
        "name": "id",
        "pattern": "^[a-z0-9]+$",
        "presentable": false,
        "primaryKey": true,
        "required": true,
        "system": true,
        "type": "text"
      },
      {
        "autogeneratePattern": "",
        "help": "",
        "hidden": false,
        "id": "text1579384326",
        "max": 0,
        "min": 0,
        "name": "name",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": false,
        "system": false,
        "type": "text"
      },
      {
        "help": "",
        "hidden": false,
        "id": "file376926767",
        "maxSelect": 0,
        "maxSize": 0,
        "mimeTypes": null,
        "name": "avatar",
        "presentable": false,
        "protected": false,
        "required": false,
        "system": false,
        "thumbs": [
          "100x100"
        ],
        "type": "file"
      },
      {
        "autogeneratePattern": "",
        "help": "",
        "hidden": false,
        "id": "text1466534506",
        "max": 0,
        "min": 0,
        "name": "role",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": false,
        "system": false,
        "type": "text"
      },
      {
        "help": "",
        "hidden": false,
        "id": "select4250944225",
        "maxSelect": 0,
        "name": "pole",
        "presentable": false,
        "required": false,
        "system": false,
        "type": "select",
        "values": [
          "Restreint",
          "Evèvenement",
          "Communication",
          "Sport & Culture",
          "Santé",
          "Formation"
        ]
      },
      {
        "exceptDomains": null,
        "help": "",
        "hidden": false,
        "id": "url2225635011",
        "name": "instagram",
        "onlyDomains": [
          "instagram.com"
        ],
        "presentable": false,
        "required": false,
        "system": false,
        "type": "url"
      },
      {
        "hidden": false,
        "id": "autodate2990389176",
        "name": "created",
        "onCreate": true,
        "onUpdate": false,
        "presentable": false,
        "system": false,
        "type": "autodate"
      },
      {
        "hidden": false,
        "id": "autodate3332085495",
        "name": "updated",
        "onCreate": true,
        "onUpdate": true,
        "presentable": false,
        "system": false,
        "type": "autodate"
      }
    ],
    "id": "pbc_413403532",
    "indexes": [],
    "listRule": null,
    "name": "organigramme_member",
    "system": false,
    "type": "base",
    "updateRule": null,
    "viewRule": null
  });

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_413403532");

  return app.delete(collection);
})
