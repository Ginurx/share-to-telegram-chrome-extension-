EXTENSION_FILES = manifest.json background.js content_script.js icon128.png

pack:
	zip -j ../share-to-telegram.zip $(EXTENSION_FILES)

.PHONY: pack
