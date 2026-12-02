// Visit the wiki for more info - https://kubejs.com/
console.info('MRAOW')

//mrow
ServerEvents.recipes(event => {
		// kill
		event.remove({ id: 'nomansland:bundle' })
		event.remove({ id: 'nomansland:integration/farmersdelight/bundle' })
		event.remove({ id: 'createdeco:pressing/zinc_sheet' })
		event.remove({ id: 'powergrid:pressing/zinc_sheet' })
		event.remove({ id: 'createcasing:pressing/andesite_alloy' })
		event.remove({ id: 'createdeco:pressing/industrial_iron_sheet' })
		event.remove({ id: 'minecraft:lead' })
		event.remove({ id: 'createdieselgenerators:compression_molding/chain' }) // output increased in custom recipe
		event.remove({ id: 'bits_n_tracks:qwxonn_head' })
		event.remove({ id: 'bits_n_tracks:atmerek_head' })
		event.remove({ id: 'bits_n_tracks:cubester_head' })
		event.remove({ id: 'bits_n_tracks:alesrr_head' })
		event.remove({ id: 'bits_n_tracks:hanahaki_head' })
		event.remove({ id: 'bits_n_tracks:special_thanks_head' })
		event.remove({ id: 'simulated:sequenced_assembly/engine_assembly' }) // fail chance lowered with custom recipe
		event.remove({ id: 'linearbearing:magnetic_port' }) // replaced with custom recipe
		event.remove({ id: 'simulated:redstone_magnet' }) // replaced with custom recipe


		// add Create Encased valve recipes
		const createValve = (output, valveMaterial) => {
				event.shaped(output, [
						'BBB',
						' A '
				], {
						A: 'create:andesite_alloy',
						B: valveMaterial
				})
		}
		
		createValve( 'createcasing:andesite_valve_handle', '#c:plates/andesite_alloy' )
		createValve( 'createcasing:zinc_valve_handle', '#c:plates/zinc' )
		createValve( 'createcasing:brass_valve_handle', '#c:plates/brass' )


		// make linearbearing:magnetic_port require magnets
		event.shaped(
		Item.of('linearbearing:magnetic_port'),
			[
				' A ',
				'BCB',
				' D '
			],
			{
				A: 'createcasing:industrial_iron_sheet',
				B: 'simulated:redstone_magnet',
				C: 'create:andesite_casing',
				D: 'create:shaft'
			}
		)


		// make simulated:redstone_magnet require magnets
		event.shaped(
		Item.of('simulated:redstone_magnet'),
			[
				'ABA',
				'CDC',
				'ABA'
			],
			{
				A: 'create:copper_sheet',
				B: 'spelunkery:raw_magnetite',
				C: 'minecraft:redstone',
				D: 'create:industrial_iron_block'
			}
		)


		// increase output of compression molding recipe for chains
		event.custom({
				"type": "createdieselgenerators:compression_molding",
				"ingredients": [
						{
								"tag": "c:nuggets/iron"
						},
						{
								"tag": "c:nuggets/iron"
						},
						{
								"tag": "c:nuggets/iron"
						}
				],
				"mold": "createdieselgenerators:chain",
				"results": [
						{
								"id": "minecraft:chain"
						}
				]
		})


		// increase success chance for engine assembly
		event.custom({
			"type": "create:sequenced_assembly",
			"ingredient": {
				"tag": "c:plates/iron"
			},
			"loops": 8,
			"results": [
				{
					"chance": 80.0,
					"id": "simulated:engine_assembly"
				},
				{
					"chance": 6.4,
					"id": "create:iron_sheet"
				},
				{
					"chance": 6,
					"id": "minecraft:iron_nugget"
				},
				{
					"chance": 4,
					"id": "create:industrial_iron_block"
				},
				{
					"chance": 3.2,
					"id": "minecraft:iron_bars"
				},
				{
					"id": "minecraft:iron_helmet"
				}
			],
			"sequence": [
				{
					"type": "create:cutting",
					"ingredients": [
						{
							"item": "simulated:incomplete_engine_assembly"
						}
					],
					"results": [
						{
							"id": "simulated:incomplete_engine_assembly"
						}
					]
				},
				{
					"type": "create:pressing",
					"ingredients": [
						{
							"item": "simulated:incomplete_engine_assembly"
						}
					],
					"results": [
						{
							"id": "simulated:incomplete_engine_assembly"
						}
					]
				}
			],
			"transitional_item": {
				"id": "simulated:incomplete_engine_assembly"
			}
		})


		// add recipe for nomansland:wooden_platform_step
		event.shapeless(Item.of( 'nomansland:wooden_platform_step', 2),['nomansland:wooden_platform_stairs'])



})



//arf
ServerEvents.tags('item', event => {
		// adding things
		event.add( 'c:plates', 'createcasing:zinc_sheet' )


		// removing things
		
})



//squawk
RecipeViewerEvents.removeEntries('item', event => {
		event.remove( 'powergrid:zinc_sheet' )
		event.remove( 'createdeco:industrial_iron_sheet' )
		event.remove( 'createcasing:andesite_sheet' )
		event.remove( 'createdeco:zinc_sheet' )
		event.remove( 'bits_n_tracks:atmerek_head' )
		event.remove( 'bits_n_tracks:qwxonn_head' )
		event.remove( 'bits_n_tracks:cubester_head' )
		event.remove( 'bits_n_tracks:alesrr_head' )
		event.remove( 'bits_n_tracks:hanahaki_head' )
		event.remove( 'bits_n_tracks:special_thanks_head' )
		
})