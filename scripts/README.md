The `getPeople.py` script populates the "People" page of the website from the
collaboration membership database (https://db.muoncollider.us). The database's
public export only includes active members who consented to being listed on
the public website (and only their public photos), so opt-outs are enforced at
the source — never hand-edit the generated files to add someone.

Dependencies: `pip install -r requirements.txt`.

This script will add new items/overwrite things in the `content/all_people`
directory, and remake the `people/index.md` file. None of these should be
manually edited given this fact.

Photos are not stored in this repository. Each member's page gets a `photo:`
URL pointing at the database's public photo endpoint
(`/api/v1/people/public/<id>/photo`), and the card loads it directly, so a new
or removed photo shows up immediately. A member without a database photo gets
the default image, `assets/images/people-default.png`. To give someone a photo
(or a better one), upload it to their record in the database.

A member whose career stage is "other" is shown with the position they
entered themselves (the database's professional title, e.g. "Lab Emeritus")
instead of "Other".

To run, just execute `python getPeople.py` from within the `scripts`
directory. Set `USMCCDB_API` to point the script at a different database
instance (e.g. a local dev one).

Normally nobody needs to run it by hand: the
`.github/workflows/update-people.yml` workflow runs it nightly (and whenever
the database pokes this repository after a membership change), commits the
regenerated content to `main`, and redeploys the site. It can also be
started manually from the Actions tab.

```stl
solid cube_corner
  facet normal 0.0 -1.0 0.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 1.0 0.0 0.0
      vertex 0.0 0.0 1.0
    endloop
  endfacet
  facet normal 0.0 0.0 -1.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 0.0 1.0 0.0
      vertex 1.0 0.0 0.0
    endloop
  endfacet
  facet normal -1.0 0.0 0.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 0.0 0.0 1.0
      vertex 0.0 1.0 0.0
    endloop
  endfacet
  facet normal 0.577 0.577 0.577
    outer loop
      vertex 1.0 0.0 0.0
      vertex 0.0 1.0 0.0
      vertex 0.0 0.0 1.0
    endloop
  endfacet
endsolid
```
