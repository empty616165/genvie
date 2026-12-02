package app

import (
	"encoding/json"
	"testing"

	"yingce/backend/internal/model"
	"yingce/backend/internal/workbench"
)

func TestCreateWorkbenchImageTaskKeepsCommerceReferenceForProvider(t *testing.T) {
	s, db, _, _ := creationTestService(t)
	profile := DefaultModelCapabilityConfigForModel(string(model.ChannelInterfaceOpenAIImage), "image-test")
	profile.Image.References.MaxImages = 4
	capabilityJSON, err := json.Marshal(profile)
	if err != nil {
		t.Fatal(err)
	}
	for _, record := range []any{
		&model.SystemSetting{Key: featureAvailabilitySettingKey, ValueJSON: `{"imageWorkbenchEnabled":true}`},
		&model.ChannelModel{ID: "image-cm", ChannelID: "channel", ModelKey: "image-test", Capability: "image", Protocol: model.ChannelInterfaceOpenAIImage, CapabilityConfigJSON: string(capabilityJSON), BillingMode: "fixed_request", UnitPriceMicrocredits: 100, PriceConfigured: true, Enabled: true},
		&model.ChannelModelPriceTier{ID: "image-tier", ChannelModelID: "image-cm", SelectorKey: "{}", SelectorJSON: "{}", BillingMode: "fixed_request", UnitPriceMicrocredits: 100, PriceConfigured: true, Enabled: true},
		&model.Resource{ID: "product-image", UserID: "user", Kind: "image", Status: model.ResourceStatusReady},
	} {
		if err := db.Create(record).Error; err != nil {
			t.Fatal(err)
		}
	}
	task, err := s.CreateWorkbenchTask("user", WorkbenchTaskInput{
		Kind: WorkbenchKindImage, Prompt: "保留商品真实外形与 Logo", Model: "image-test", ChannelID: "channel",
		Parameters: map[string]any{"size": "1024x1024", "count": 1},
		References: []workbench.TaskReference{{ResourceID: "product-image", Kind: "image", Role: "reference"}},
	}, "", "")
	if err != nil {
		t.Fatal(err)
	}
	var stored model.Task
	if err := db.First(&stored, "id = ?", task.ID).Error; err != nil {
		t.Fatal(err)
	}
	var input canvasGenerationInput
	if err := json.Unmarshal([]byte(stored.InputJSON), &input); err != nil {
		t.Fatal(err)
	}
	if len(input.ReferenceImages) != 1 || input.ReferenceImages[0].StorageKey != "resource:product-image" {
		t.Fatalf("stored references = %+v", input.ReferenceImages)
	}
	input.ReferenceImages[0].DataURL = testReferenceImageDataURL
	request := protocolRequestFromInput(input)
	if len(request.Images) != 1 || request.Images[0].Role != "edit_source" || request.Images[0].DataURL != testReferenceImageDataURL {
		t.Fatalf("provider images = %+v", request.Images)
	}
}
