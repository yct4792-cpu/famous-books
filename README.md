# Famous books of the world

A web page with 1,244 famous books from around the world, in English and Chinese.

## Open it

Go to https://yct4792-cpu.github.io/famous-books/

To install it as an app on an iPhone, open that address in Safari, tap **Share**, then **Add to Home Screen**. On Android or a computer, open it in Chrome and choose **Install**. Open the app once while online; after that it also works offline, apart from links to other websites.

You can also download the files and open `index.html` in a browser.

## The files

| File | What it does |
| --- | --- |
| `index.html` | The skeleton of the page: header, tabs, the empty main area and the pop-up card |
| `style.css` | How it looks: colours, type, layout, light and dark mode |
| `books.js` | The list of books. Each line is one book |
| `app.js` | What it does: fills the page with books, draws the charts, runs the search and the pop-up |
| `manifest.webmanifest` | The app's name, colours and icons |
| `sw.js` | Keeps a copy on the device so the app opens offline |
| `icons/` | The app icon in each size |
| `fonts.css`, `fonts/` | The two typefaces, Figtree and Literata, with their licences |

## Add a book

1. Open `books.js` and copy any line in the list.
2. Change the title, author, year and description. The notes at the top of the file explain each short name.
3. Save, then refresh the page. The shelf, charts and counts update by themselves. The installed app shows a change the second time it is opened online.

If the book's country or language is new, add it to `COUNTRIES` or `LANGUAGES` at the end of the same file.

## About the information

The list was written from general knowledge in December 2026. The years were then checked against public book catalogues and reference pages such as Wikipedia. Of the 1,244 books, 1,223 agree, 11 were corrected and 10 could not be confirmed. Many ancient dates are approximate.

The 10 to treat with care: Flowers in the Mirror (this page says 1818, Wikipedia says 1827), Nahj al-Balagha (about 1009 here, 10th century on Wikipedia), The Great Learning, Instructions for Practical Living, Nalan's Lyrics, Thirty-Six Stratagems, Waiting for the Dawn, Merits and Failures of Successive Dynasties, The Golden Age, and My Spiritual Homeland.
