// generates api requests to update {route}.json files in {city}_data folder
export function requestGen(city) {
    const possibleCities = {
        'boston': [
            { id: 'Red', onestop_id: 'r-drt2-redline'},
            { id: 'Orange', onestop_id: 'r-drt2-orangeline'},
            { id: 'Blue', onestop_id: 'r-drt3p-blueline'},
            { id: 'Mattapan', onestop_id: 'r-drt2q-mattapanline'},
            { id: 'Green-B', onestop_id: 'r-drt2-b'},
            { id: 'Green-C', onestop_id: 'r-drt2-c'},
            { id: 'Green-D', onestop_id: 'r-drt2-d'},
            { id: 'Green-E', onestop_id: 'r-drt2-e'},
        ],
        'paris': [
            { id: '1', onestop_id: 'r-u09t-1'},
            { id: '2', onestop_id: 'r-u09w-2'},
            { id: '3', onestop_id: 'r-u09w-3'},
            { id: '4', onestop_id: 'r-u09tv-4'},
            { id: '5', onestop_id: 'r-u09wn-5'},
            { id: '6', onestop_id: 'r-u09tv-6'},
            { id: '7', onestop_id: 'r-u09t-7'},
            { id: '8', onestop_id: 'r-u09t-8'},
            { id: '9', onestop_id: 'r-u09t-9'},
            { id: '10', onestop_id: 'r-u09t-10'},
            { id: '11', onestop_id: 'r-u09w-11'},
            { id: '12', onestop_id: 'r-u09t-12'},
            { id: '13', onestop_id: 'r-u09w-13'},
            { id: '14', onestop_id: 'r-u09t-14'},
            { id: '3B', onestop_id: 'r-u09wn8-3b'},
            { id: '7B', onestop_id: 'r-u09wn-7b'},
        ],
        'tokyo': [
            { id: 'toei_1', onestop_id: 'r-xn76-浅草線'},
            { id: 'toei_2', onestop_id: 'r-xn77-三田線'},
            { id: 'toei_3', onestop_id: 'r-xn77-新宿線'},
            { id: 'toei_4', onestop_id: 'r-xn77-大江戸線'},
            { id: 'tokyometro_1', onestop_id: 'r-xn77h-銀座線'},
            { id: 'tokyometro_2', onestop_id: 'r-xn77-丸ノ内線'},
            { id: 'tokyometro_3', onestop_id: 'r-xn77-日比谷線'},
            { id: 'tokyometro_4', onestop_id: 'r-xn77-東西線'},
            { id: 'tokyometro_5', onestop_id: 'r-xn77-千代田線'},
            { id: 'tokyometro_6', onestop_id: 'r-xn77-有楽町線'},
            { id: 'tokyometro_7', onestop_id: 'r-xn77-半蔵門線'},
            { id: 'tokyometro_8', onestop_id: 'r-xn77-南北線'},
            { id: 'tokyometro_9', onestop_id: 'r-xn77-副都心線'},
        ],
        'nyc':[
            { id: 'A', onestop_id: 'r-dr5r-a', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'C', onestop_id: 'r-dr5r-c', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'E', onestop_id: 'r-dr5r-e', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'B', onestop_id: 'r-dr5r-b', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'D', onestop_id: 'r-dr5r-d', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'F', onestop_id: 'r-dr5r-f', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'FX', onestop_id: 'r-dr5r-fx', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'M', onestop_id: 'r-dr5r-m', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'G', onestop_id: 'r-dr5r-g', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'J', onestop_id: 'r-dr5r-j', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'Z', onestop_id: 'r-dr5r-z', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'L', onestop_id: 'r-dr5r-l', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'N', onestop_id: 'r-dr5r-n', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'Q', onestop_id: 'r-dr5r-q', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'R', onestop_id: 'r-dr5r-r', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'W', onestop_id: 'r-dr5r-w', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'GS', onestop_id: 'r-dr5ru7-s', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'FS', onestop_id: 'r-dr5rm-s', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: 'H', onestop_id: 'r-dr5wb-s', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '1', onestop_id: 'r-dr72-1', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '2', onestop_id: 'r-dr5r-2', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '3', onestop_id: 'r-dr5r-3', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '4', onestop_id: 'r-dr5r-4', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '5', onestop_id: 'r-dr5r-5', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '6', onestop_id: 'r-dr72-6', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '6X', onestop_id: 'r-dr72-6x', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '7', onestop_id: 'r-dr5r-7', color: '', stops: new Set(),
                name: '', abbreviation: ''},
            { id: '7X', onestop_id: 'r-dr5r-7x', color: '', stops: new Set(),
                name: '', abbreviation: ''},
        ],
    }

    if (!(city in possibleCities)) {
        console.log(`No current info on ${city} routes`);
    } else {
        console.log(`$env:KEY = "iwa_live_tlv2api_e2f6ec1a4133509c799a0f8db3276024c97b260457e988bc3SaWwe"`);
        
        for (const route of possibleCities[city]) { 
            const route_id = route.id.toLowerCase();
            const address = `public/${city}_data/${route_id}.json`;
            const relative_day = `TUESDAY`;

            console.log(`curl.exe -H "apikey: $env:KEY" -o ${address} "https://transit.land/api/v2/rest/routes/${route.onestop_id}/patterns?relative_date=${relative_day}&use_service_window=true&include_timetable=true&include_shapes=true&include_stops=true&encoding=array"; python src/format_json.py ${address} temp.json; if ($LASTEXITCODE -eq 0) { Move-Item temp.json ${address} -Force }`);
        
        }
    }
}

// paste in terminal: 
// node -e "console.log(require('./src/api_requests').requestGen('city'))" 