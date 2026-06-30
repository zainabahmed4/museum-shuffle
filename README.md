# Web Development Project 4 - Museum Shuffle

Submitted by: **Zainab Ahmed**

This web app: **Museum Shuffle helps users discover random artwork from the Harvard Art Museums API. Users can click the Discover button to see a new artwork with its image, artist, culture, and classification. Users can also ban specific attribute values so future discoveries avoid matching artworks, and they can view a scrollable history of artwork seen during the current session.**

Time spent: **10** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - The app displays the artwork image, artist, culture, and classification from the Harvard Art Museums API.
  - The same attribute types are shown for each discovered artwork.
- [x] **Only one item/data from API call response is viewable at a time and at least one image is displayed per API call**
  - A single artwork is displayed in the main artwork card at one time.
  - The displayed attributes come from the same API result as the image.
  - Each API request is filtered to request artworks with images.
- [x] **API call response results should appear random to the user**
  - The API request uses random sorting so the Discover button returns different artworks.
- [x] **Clicking on a displayed value for one attribute adds it to a displayed ban list**
  - The artist, culture, and classification values are clickable.
  - Clicking one of those values immediately adds it to the ban list.
  - Clicking an item in the ban list immediately removes it from the ban list.
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**
  - New API results are checked against the current ban list before being displayed.
  - If an artwork matches a banned artist, culture, or classification, the app tries another random artwork.
  - [x] _To ensure an accurate grade, your recording **must** show that when clicked, an attribute in the ban list is immediately removed from the list of banned attributes_

The following **optional** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list
- [x] Users can see a stored history of their previously displayed results from this session
  - A dedicated Seen Artworks section displays previous artwork images and titles.
  - Each time the Discover button displays a new artwork, the history updates with the newest API result.

The following **additional** features are implemented:

- [x] Custom museum-inspired visual design with cards, rounded corners, hover states, and custom fonts
- [x] Scrollable Seen Artworks list so the card keeps its size while history grows
- [x] Error message if the app cannot find a new artwork that avoids the ban list
- [x] Hero card background image and outlined card styling

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='my-app/museum-shuffle-gif.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with [Kap](https://getkap.co/) for macOS.

## Notes

One challenge was working with random API results while still respecting the ban list. Since the API returns random artwork, the app checks each new artwork against the banned values and tries again if it finds a match. Another challenge was keeping the Seen Artworks section scrollable without changing the size of the card.

## License

    Copyright 2026 Zainab Ahmed

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
