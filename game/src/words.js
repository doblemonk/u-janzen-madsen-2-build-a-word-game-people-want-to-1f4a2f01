// The word list Wordwell accepts: common English words, 3 to 7 letters. Curated by hand
// for this game — no borrowed list. Words are stored as one space-separated string so the
// file stays compact; isWord() checks membership in a Set built once at boot.
const WORDS_TEXT = `
ace act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe
bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bow box boy bud bug bun bus but buy
cab can cap car cat cod cog con cop cow coy cry cub cue cup cut
dad dam day den dew did die dig dim din dip dog dot dry due dug
ear eat eel egg ego elf elk elm end era eve eye
fad fan far fat fee few fig fin fir fit fix flu fly fog for fox fun fur
gap gas gem get gig gin got gum gun gut guy
had ham has hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hum hut
ice ill ink inn ion
jam jar jaw jet job jog joy jug jut
keen keep kept key kid kin kip kit knee knew knit knot know
lab lad lag lam lap law lay led leg let lid lie lip lit log lot low
mad man map mat may men met mix mob mod mom mud mug
nap net new nil nod nor not now nut
oak oar oat odd off oil old one opt orb ore our out owl own
pad pal pan par pat paw pay pea pen per pet pie pig pin pit ply pod pop pot pro pry pub pun pup put
rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut
sad sag sap sat saw say sea see set sew she shy sick side sin sip sir sit six ski sky sly sob sod son sow soy spa spy sty sub sue sum sun sup
tab tag tan tap tar tea ten the tie tin tip toe ton too top tow toy try tub tug two
up use
van vat via vow
wag war was wax way web wed wet who why wig win wit wok won wood wool
yak yam yap yaw yes yet you
zip zoo
able acid aged also area army away
baby back bake ball band bank bare bark barn base bash bath beam bean bear beat beef beer been bell belt bend bent best beta bets bike bill bind bird bite bit blew blow blue boat body boil bold bolt bomb bond bone book boom boot bore born both bout bowl bulk bull bump burn bury bush busy
cake call calm came camp cane care carp cart case cash cast cats cave cell cent chap char chat chef chew chin chip chop cite city clad clam clan clap claw clay clean clear clerk cliff climb clip clock close cloth cloud club clue coal coast coat code coil coin cold colt come cone cook cool cope copy cord core corn cost cozy crab crew crop crow cube cure curl cute
dance dare dark data date dawn dead deal dear debt deck deed deep deer deed dell demo dent deny desk dial dice died diet dime dine ding dirt dish dive dock does dog doll dome done door dose dot dove down drag draw drew drip drop drum duck dude due dull dump dust duty
each earl earn ears earth ease east easy eat echo edge edit eel eggs else emit end ends epic era ere err essay even ever every evil exact exam
face fact fail fair fall fame fan far farm fast fate fear feat fee feed feel feet fell felt fence fern few fiat fib field fifth fifty fight file fill film find fine fir fire firm fish fist fit fix flag flame flap flat flee fleet flesh flex flew flip flow flu fly foam fog fold folk fond food fool foot ford fore fork form fort found four fowl fox fraction frame free fresh fried friend frog from front frost fruit fuel full fun fund funny
gain gala game gap garden gas gate gave gaze gear gem gene gent germ get gift girl give glad glass gleam glide gloom glory glove glow glue goal goat gold golf gone good gore gown grab grain grand grant grape graph grasp grass grave gray great green greet grew grey grid grin grip grit groan group grow grub guard guess guest guide guild guilt gulf gum gun gut guy
habit hail hair half hall hand hang hard harm harp hart hash haste hat hate haul have hawk hay haze head heal heap hear heart heat heel held hell help hen her herd here hero hid high hill him hint hire his hit hobby hold hole holy home honest honey honor hook hope horn horse hose host hot hotel hour house huge human humor hunt hurt hush
ice icon idea idle ill inch into iron island issue item
jacket jail jam jar jaw jazz jeans jet jewel job join joint joke jolly joy judge juice jump jungle junior just
keen keep kept kettle key kick kid kind king kiss kit kitchen kite kitten knee knew knife knight knock knot know known
label labor lack lad lady lake lamb lamp land lane lap large laser last late laugh law lawn lay layer lazy lead leaf lean learn least leather leave led left leg legal lend lens less lesson let letter level liar liberal liberty lid lie life lift light like likely limb limit line link lion lip list listen little live load loan lock log lone long look loose lord lose loss lost lot loud love low lower luck lunch lung
machine mad made magic mail main major make male mall man manage many map march mark market marriage married marry mask mass master match mate math matter may mayor meal mean meant measure meat meet member memory men mend menu mere mess metal meter method middle might mild mile milk mill mind mine minor mint minute mirror miss mist mix mode model modern mom moment money month mood moon more morning most mother motion motor mount mouse mouth move movie much mud mug mule
nail name narrow nation native nature near neat neck need needle neighbor neither nerve nest net never new news next nice night nine no noble nobody nod noise none noon nor normal north nose note nothing notice notion novel now number nurse nut
oak oar oat oath object obtain obvious occasion ocean odd off offer officer often oil old on once one only onto open opera opinion oppose option or oral orange orbit order organ origin other our out outer outfit outline output outside oven over owe own owner
pace pack page pain paint pair palace pale pan panel panic paper parent park part party pass past path patient pattern pause pay peace peach peak pear pen pencil people pepper per perfect perform perhaps period permanent permit person pet phase phone photo phrase pick picture piece pig pile pilot pin pink pipe pitch place plain plan plane planet plant plastic plate play plaza please plenty plot plus pocket poem poet point pole police policy pond pool poor pop popular port pose post pot pound pour powder power praise pray precise predict prefer prepare present press pressure pretty prevent price pride priest prime prince print prior prison private prize probably problem proceed process produce product profile profit program project promise proof proper property propose protect proud prove provide public pull pulse pump punch pure purple purpose push put
queen quest quick quiet quit quite quiz quote
race radio rail rain raise range rank rapid rare rate rather raw ray reach react read ready real realm rear reason rebel recall recent recipe reckon record red reduce refer reflect reform refuse regard region regret regular relate release relief rely remain remember remind remote remove rent repair repeat replace reply report represent require rescue research reserve resist resolve resort resource respect respond rest result retire return reveal review reward rice rich ride right ring rise risk river road roam rock role roll roof room root rope rose rough round route row royal rub rude rug rule run rural rush
sad safe said sail sale salt same sample sand sang sat save say scale scan scar scene school science scope score scout scrap screen screw sea seal search season seat second secret section sector secure see seed seek seem seen seize select sell send sense sent series serve set settle seven several severe shade shadow shake shall shame shape share sharp she sheep sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shut shy sick side sigh sight sign silent silk silver similar simple since sing single sink sir sister sit site six size ski skill skin skirt sky slave sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth snake snap snow so soap social sock soda soft soil solar sold sole solid solve some son song soon sore sort soul sound soup source south space spare speak special speed spell spend sphere spill spin spirit split spoke sport spot spray spread spring square stable staff stage stain stair stake stand star stare start state station stay steady steak steal steam steel steep stem step stick still sting stir stock stomach stone stood stop store storm story stove straight strain strange strap straw stream street stress stretch strict strike string strip stroke strong struggle student studio study stuff style subject submit success such sudden suffer sugar suggest suit summer sun super supply support suppose sure surface surge surprise surround survey survive suspect sustain swear sweep sweet swim swing switch symbol system
table tackle tail take tale talk tall tank tap tape target task taste tax tea teach team tear tech tell ten tend tennis tent term test text than thank that the their them then there these they thick thin thing think third this those though thought thousand threat three throat through throw thumb thus ticket tide tie tight till time tin tiny tip tire title to today toe together toilet told toll tomato tomorrow ton tone tongue tonight too tool tooth top topic total touch tough tour toward tower town toy trace track trade trail train trait travel tread treat tree trend trial tribe trick tried trip troop truck true truly trunk trust truth try tube tune turn twelve twenty twice twin two type
ugly ultimate unable uncertain uncle under union unit unite unity until up upon upper upset urban urge us use used useful user usual
vacant vague vain valid valley value van vary vast vegetable vehicle vendor venture verb verse version very vessel veteran via victim victory view village vine vinyl violate violence virtual virtue virus visible vision visit visual vital vivid vocal voice volume vote
wage wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon wear weather web wedding week weird welcome well west wet what wheel when where which while whip whisper white who whole whose why wide wife wild will win wind window wine wing winner winter wipe wire wisdom wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound wrap write wrong
yard year yell yellow yes yet yield you young your youth
zero zone zoo zoom
stone storm short sharp shine shirt shock shoot shore skill sleep slice slide slope small smart smell smile smoke snake snow solar solid solve sorry sound soup south space spare speak speed spell spend spice spill spine split spoke sport staff stage stair stand start state stay steak steal steam steel steep stick still stood store story stove stuck study style sugar sunny super sure surf swing sword
table taken tales talks tall tank tape task taste teach tears teeth tell temple tent term text thank theater thick thief thing think third thirst thirty though thread threat three throat thumb ticket tiger tight timber time tiny tired title toast today toe token told toll tomato tongue tonight tool tooth top topic torch total touch tough towel tower town toy trace track trade trail train trait travel tread treat tree trend trial tribe trick tried trip troop truck true truly trunk trust truth try tube tune turn twelve twenty twice twin two type
under unfair union unit unite unity until upper upset urban urge use used useful user usual
vacant vague vain valid valley value van vary vast vendor venture verb verse version very vessel veteran via victim victory view village vine vinyl violate virtual virtue virus visible vision visit visual vital vivid vocal voice volume vote
wage waist wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon wear weather web wedding week weird welcome well west wet what wheel when where which while whip whisper white who whole whose why wide wife wild will win wind window wine wing winner winter wipe wire wisdom wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound wrap write wrong
yard year yell yellow yes yet yield you young your youth
`;
export const WORDS = new Set(WORDS_TEXT.split(/\s+/).filter((w) => w.length >= 3 && w.length <= 7));
export function isWord(word) {
  return word.length >= 3 && WORDS.has(word.toLowerCase());
}
