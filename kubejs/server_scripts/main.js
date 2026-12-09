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
		event.remove({ id: 'gnkinetics:crafting/large_magnet_gear' })
		event.remove({ id: 'gnkinetics:crafting/magnet_gear' })




		// add Create Encased valve recipes
		const createValve = (output, valveMaterial) => {
			event.shaped(output, [
					'BBB',
					' A '
			],
			{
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
		Item.of('simulated:redstone_magnet' ),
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


		// make gnkinetics:large_magnet_gear require magnets
		event.shaped(
		Item.of('gnkinetics:large_magnet_gear' ),
			[
				' A ',
				'BCB',
				' A '
			],
			{
				A: 'spelunkery:raw_magnetite',
				B: 'create:transmitter',
				C: ['gnkinetics:large_industrial_gear','gnkinetics:shaftless_large_industrial_gear']
			}
		)


		// make gnkinetics:magnet_gear require magnets
		event.shapeless(
		Item.of('gnkinetics:magnet_gear' ),
			[
				['gnkinetics:industrial_gear','gnkinetics:shaftless_industrial_gear'],
				'create:transmitter',
				'spelunkery:raw_magnetite'
			]
		)


		// increase output of compression molding recipe for chains and add an option for using zinc
		const chainMolding = (input) => {
			event.custom({
					"type": "createdieselgenerators:compression_molding",
					"ingredients": [
							{
									"tag": input
							},
							{
									"tag": input
							},
							{
									"tag": input
							}
					],
					"mold": "createdieselgenerators:chain",
					"results": [
							{
									"id": "minecraft:chain"
							}
					]
			})
		}
		chainMolding( "c:nuggets/iron" )
		chainMolding( "c:nuggets/zinc" )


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


		// add recipe for kubejs:pontoon
		event.shaped('kubejs:pontoon', [
			'SWS'
		],
		{
			W: '#minecraft:wool',
			S: 'create:iron_sheet'
		})


		// add recipe for kubejs:dumbell
		event.shaped('kubejs:dumbell', [
			'III',
		],
		{
			I: 'slag:cast_iron_ingot'
		})


		// add recipe for kubejs:counterweight_20
		event.shaped('kubejs:counterweight_20', [
			'III',
			'IBI',
			'III'
		],
		{
			I: 'slag:cast_iron_ingot',
			B: 'slag:cast_iron_block'
		})


		// add recipe for kubejs:counterweight_40
		event.shapeless('kubejs:counterweight_40', ['kubejs:counterweight_20','kubejs:counterweight_20'])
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