<script setup lang="ts">
import Accordion from '@/component/accordion.vue';
import { ref, useTemplateRef } from 'vue';
import { RouterLink } from 'vue-router';

const endpoint = "https://Cubyz.net/api/serverList";

function copyEndpoint(){
    navigator.clipboard.writeText(endpoint);
}

//  filter
const showFilter = ref(false);
const filterMaxPlayerCountUnlimited = ref(true);

const filterTags = ref(new Set<String>(["test","test2"]));
const selectedFilterTag = ref(null);
function addFilterTagFn(){
    if(selectedFilterTag.value)
        filterTags.value.add(selectedFilterTag.value);
}

//sorting
class Sorting{
    displayedName:string = "";
    id:string = "";
};
const sortingTypes = ref<Sorting[]>([
    { displayedName: "most players",           id:"maxPlayers"},
    { displayedName: "least players",          id:"minPlayers"},
    { displayedName: "most liked",             id:"maxLiked"},
    { displayedName: "least liked",            id:"minPlayers"},
    { displayedName: "alphabetically",         id:"minAlpha"},
    { displayedName: "reverse alphabetically", id:"maxAlpha"},
    { displayedName: "newest",                 id:"newest"},
]);
const currentSortingType = ref("maxLiked");


// tags
const tags = ref<string[]>([
    "PVP","Anarchy"
]);

//servers
class Server{
    name:string = "Server Name";
    description:string = "The coolest cubyz server so far Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas explicabo sit modi ea iusto est, earum repellat adipisci laudantium quod provident, obcaecati deserunt excepturi doloremque dolor recusandae nulla sed sunt! ";
    author:string = "QuantumDeveloper";
    tags:string[] = ["Anarchy","PVP"];
    maxPlayerCount:number    = 20;
    onlinePlayerCount:number = 0;
};
const servers = ref<Server[]>([new Server(),new Server(),new Server()]);
</script>
<template>
    <div class="warning">
        <div class="content">
            Community servers are independently operated by their respective owners. 
            The Cubyz developers do not necessary operate, review or endorse listed servers.
        </div>
    </div>

    <div class="backshadow content" >
        <Accordion title="Server List Endpoint">
            (THIS FEATURE ISNT IMPLEMENTED YET) <br>
            <i>{{ endpoint  }}</i> 
            <button v-on:click="copyEndpoint">Copy to clipboard</button>  <br>
            You can add a Server List Endpoints to your client, to always display the newest servers. <br><br>

            <small><a href="TODO">How do I add this to my client?</a></small> (TODO)
        </Accordion>
    </div>
    <div class="backshadow content" style="padding-top: 0em;">
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="searchBtnBar">
                <router-link to="/serverAdd">
                    <button class="searchBtn" >
                        Add
                    </button>
                </router-link>
            </div>
            <input type="search" class="search" name="" id="" placeholder="Search">
            <div class="searchBtnBar" >
                <button class="searchBtn" v-on:click="showFilter =! showFilter">Filter</button>
                <button class="searchBtn">Search</button>
                <button class="searchBtn" popovertarget="sort" style="anchor-name: --sort;">
                    <img src="/ui/inventory/sort_icon.png" style="height: 1em">
                </button>                
            </div>
        </div>
        <div id="sort" popover style="position-anchor: --sort;inset: auto; margin: 0;padding: 0; position-area: bottom span-right;background-color: transparent;border-color: transparent;">
            <div style="display: grid;">

            <!-- style="flex-shrink: 0;display: inline;" -->
            
            <button v-for="sortingType in sortingTypes" style="margin: 0;width: 100%;" popovertarget="sort" v-on:click="currentSortingType = sortingType.id"> {{ sortingType.displayedName }} </button>
            </div>
        </div>
        <div v-if="showFilter" >
            <div style="padding-top: 1em;display: grid;grid-template-columns: 1fr 1fr;">
                
                <label for="version" class="filterLabel"> Version: </label>
                <select name="version" id="version" class="filterValue">
                    <option value="*">All</option>
                    <option value="0.0">0.0</option>
                    <option value="0.1">0.1</option>
                    <option value="0.2">0.2</option>
                    <option value="0.3">0.3</option>
                    <option value="0.4">0.4</option>
                    <option value="0.5">0.5</option>
                    <option value="master">master</option>
                </select>

                <label for="addon" class="filterLabel"> Addon: </label>
                <select name="version" id="addon" class="filterValue">
                    <option value="*">All</option>
                    <option value="no">no addons</option>
                    <option value="yes">with addons</option>
                </select>
                <label for="mod" class="filterLabel"> requires Mod: </label>
                <input type="checkbox" name="" id="" class="filterValue">  <br>
                


                <label for="min-player" class="filterLabel"> min. player count: </label>
                <input type="number" name="min-player" id="min-player" value="0" class="filterValue">
                <label for="max-player" class="filterLabel"> max. player count: </label>
                <div class="filterValue">
                    unlimited:
                    <input v-model="filterMaxPlayerCountUnlimited" type="checkbox" name="max-player-unlimited" id="max-player-unlimited">
                    <br> 
                    <input type="number" v-if="!filterMaxPlayerCountUnlimited" name="max-player" id="max-player">
                </div>
            </div>
            <label for="tags"> tags: </label>
            <div style="display: flex;gap: 2px;padding-top: 1em;" >
                    <div v-for="tag in filterTags" style="background-color: green; border-radius: 0.5em; width: fit-content; padding: 0.5em;cursor: pointer;"
                        v-on:click="filterTags.delete(tag)">
                        {{tag}} 
                        <img src="/ui/delete_icon.png" alt="" style="height: 1em;cursor: pointer;">
                    </div>
                    <!-- <div style="background-color: green; border-radius: 0.5em; width: fit-content; padding: 0.5em;cursor: pointer;">+ Add Tag</div> -->
                    <div  style="background-color: green; border-radius: 0.5em; width: fit-content; padding: 0.25em;cursor: pointer;">
                        <select v-model="selectedFilterTag" style="height: 2em; box-sizing: border-box; font-size: 1em;margin: 0;vertical-align:  bottom;">
                            <option v-for="tag in tags" :value="tag">{{tag}}</option>
                        </select>
                        <div style="display: inline-block;  height: 2em; width: 1.5em; background-color: #00000099; margin: 0 0.1em;vertical-align: bottom; box-sizing: border-box; border-radius: 0.5em; text-align: center;padding: 0.5em;"
                            v-on:click="addFilterTagFn()"
                        >
                            +
                        </div>
                    </div>
            </div>
        </div>
    </div>
    <div v-for="server in servers" class="server" style="display: flex; background-color: #0002; border-radius: 1em; margin-top: 0.5em;">
        <div>
            <img src="/logo.png" alt="" style="height: 4em;display: inline;vertical-align: top;">
            <div style="text-align: center;padding-top: 1em;">
                {{server.onlinePlayerCount}}/{{server.maxPlayerCount}}
            </div>
        </div>
        <div>
            <!-- TODO: Click name for more information  -->
            <h1 style="display: inline;cursor: pointer;">{{server.name}}</h1>
            <br>
            {{server.description}}
            <br>

            <!-- TODO: clicking on user to their profilpage  -->
            <small style="color: lightblue;cursor: pointer;">
                by @{{server.author}}
            </small>
            <!-- TODO: make tags clickable to show similar servers. (i.e. just add a tag to the filters)  -->
            <div style="display: flex;gap: 2px;padding-top: 1em;" >
                <div v-for="tag in server.tags" style="background-color: green; border-radius: 0.5em; width: fit-content; padding: 0.5em;cursor: pointer; font-size: small;">
                    {{ tag }}
                </div>
            </div>
        </div>

        

    </div>
</template>
<style>
.content {
    padding: 1em;
}
.warning {
    background-color: #770000;
    border-radius: 5px;
}
.backshadow{
    background-color: #00000055;
    border-radius: 5px;
}
.server{
    padding-left: 1em;
    padding-right: 1em;
    /* background-color: red; */
}

.search{
    flex: 1;
    font-size: 2em;
}
.searchBtnBar{
    display: flex;
    gap: 8px;
}
.searchBtn{
    flex-shrink: 0;
    font-size: 1.5em;
    margin-left: 0;
    margin-right: 0;
}
@media (max-width: 800px){
    .searchBtnBar{
        width: 100%;
    }
    .searchBtn{
        flex: 1;
    }
}

.filterLabel{
    grid-column: 1;
}
.filterValue{
    grid-column: 2;
}
.server{
    padding: 1em;
}
</style>