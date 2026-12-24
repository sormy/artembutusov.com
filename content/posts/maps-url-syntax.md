---
title: "maps URL syntax"
description: "URL schemes to open a location or route in Google Maps, Apple Maps, Bing Maps, Yandex Maps and geo: links, with examples."
date: "2017-05-03T00:04:17-04:00"
lastmod: "2017-05-03T14:32:05-04:00"
---

<h2>List of map services</h2>
<ul>
	<li><a href="https://developers.google.com/maps/documentation/ios-sdk/urlscheme">Google Maps URL Scheme</a>
	<li><a href="https://tools.ietf.org/rfc/rfc5870">GEO URL Scheme</a>
	<li><a href="https://developer.apple.com/library/content/featuredarticles/iPhoneURLScheme_Reference/MapLinks/MapLinks.html">Apple Maps URL Scheme</a>
	<li>maps:// URL Scheme (unofficial, supported by Apple, see behind)
	<li><a href="https://msdn.microsoft.com/en-us/library/dn217138.aspx">Bing Maps URL Scheme</a>
	<li><a href="https://tech.yandex.ru/yandex-apps-launch/maps/doc/concepts/yandexmaps-ios-app-docpage/#buildroute">Yandex Maps URL Scheme (application only)</a>
</ul>

<h2>Tests</h2>
<ul>
	<li><a href="geo:37.768287,-122.481165" target="_blank">geo: scheme test (geo marker)</a>
	<li>OS X 10.11 - doesn't work
	<li>iOS 8.4 - doesn't work
	<li>iOS 10.x - doesn't work
	<li>Android 5.x, 6.x, 7.x - native Google Maps or ask what maps app to use
</ul>

<ul>
	<li><a href="maps://?saddr=Current+Location&daddr=San+Francisco" target="_blank">maps: scheme test</a>
	<li>OS X 10.11 - native Apple Maps
	<li>iOS 8.4 - native Apple Maps
	<li>iOS 10.x - native Apple Maps
	<li>Android 5.x, 6.x, 7.x - doesn't work
</ul>

<ul>
	<li><a href="https://maps.apple.com/?saddr=Current+Location&daddr=San+Francisco" target="_blank">https maps.apple.com test</a>
	<li><a href="http://maps.apple.com/?saddr=Current+Location&daddr=San+Francisco" target="_blank">http maps.apple.com test</a>
	<li>OS X 10.11 - native Apple Maps
	<li>iOS 8.4 - native Apple Maps
	<li>iOS 10.x - native Apple Maps
	<li>Android 5.x, 6.x, 7.x - open url in browser and redirect to native Google Maps or ask what maps app to use
</ul>

<ul>
	<li><a href="https://maps.google.com/?saddr=Current+Location&daddr=San+Francisco" target="_blank">https maps.google.com test</a>
	<li><a href="http://maps.google.com/?saddr=Current+Location&daddr=San+Francisco" target="_blank">http maps.google.com test</a>
	<li><a href="https://www.google.com/maps/dir/Current+Location/San+Francisco" target="_blank">https www.google.com/maps test</a>
	<li><a href="http://www.google.com/maps/dir/Current+Location/San+Francisco" target="_blank">http www.google.com/maps test</a>
	<li>iOS &lt;9 - Google Maps in browser
	<li>iOS 9+ - native Google Maps if installed, otherwise Google Maps in browser
	<li>Android 5.x, 6.x, 7.x - native Google Maps or ask what maps app to use
</ul>
