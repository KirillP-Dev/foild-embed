# foild-embed

Puts a foil Magic card that tilts under the mouse on any website, with the foils of [Foild](https://github.com/KirillP-Dev/Foild).

Pick a card and copy its code at **[kirillp-dev.github.io/foild-embed](https://kirillp-dev.github.io/foild-embed/)**, or write it yourself:

```html
<script src="https://kirillp-dev.github.io/foild-embed/foild.js" async></script>
<foild-card card="fdn/391">Etali, Primal Storm</foild-card>
```

For sites that don't allow scripts:

```html
<iframe src="https://kirillp-dev.github.io/foild-embed/card.html?card=fdn/391&name=Etali,+Primal+Storm" title="Foil card" width="375" height="522" style="border: 0" loading="lazy"></iframe>
```

- `card`: set and number, or a link to the card on Scryfall
- `foil`: which foil to show, such as `Surge foil` or `Nonfoil`, for cards sold in more than one
- `side`: `back` for the other side of a double-faced card
- `switch`: adds a button below the card that steps through its foils and nonfoil
- `autoload`: shows the card at once, without the button

In the iframe's address, the last two are `&switch` and `&autoload`.

The page only loads a small script. The card and the viewer load when someone presses the button.

Set the width of `foild-card` with CSS. The text inside the tag is shown above the button.

## Build

`viewer.js` and `assets` are made from [foild-core](https://github.com/KirillP-Dev/foild-core), in the version that is in `CORE_VERSION`. To update them, clone it next to this folder and run `./build.sh`.

## License

You may use, change and share this for free for any noncommercial purpose, under the [PolyForm Noncommercial License 1.0.0](LICENSE.md). Pass on that license and the line in [NOTICE](NOTICE) with it.

The license doesn't cover the names, symbols and artwork of Wizards of the Coast, or the shapes from the [Mana font](https://github.com/andrewgioia/mana) by Andrew Gioia (MIT). This is unofficial Fan Content, not made or endorsed by Wizards of the Coast or Scryfall.
