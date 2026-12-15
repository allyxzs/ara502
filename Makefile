.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara502 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara502 demo

grafico:
	./bin/ara502 grafico > assets/grafico.svg

serve:
	./bin/ara502 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara502 grafico > /tmp/ara502-grafico-check.svg
	diff assets/grafico.svg /tmp/ara502-grafico-check.svg
	./bin/ara502 demo > /dev/null

clean:
	rm -rf node_modules dist
