import { test, expect } from "../fixtures/app.fixture";
import { uniqueName } from "../utils/random";

test.describe("Posts", () => {
  test("hiển thị trang danh sách bài viết", async ({ postPage }) => {
    await postPage.goto();

    await expect(postPage.getHeading()).toContainText("Posts");
    await expect(postPage.addNewButton).toBeVisible();
  });

  test("tạo bài viết nháp mới và tìm thấy trong danh sách", async ({
    postPage,
  }) => {
    const title = uniqueName("Auto Post");

    await postPage.openNewPost();
    await postPage.createDraftPost(title);

    await postPage.goto();
    await postPage.searchPost(title);

    await expect(postPage.getPostRow(title)).toBeVisible();
  });
});
